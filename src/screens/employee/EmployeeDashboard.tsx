
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { isAxiosError } from "axios";

import {
  createOrder,
  getApiErrorMessage,
  getMyOrder,
  getProducts,
  updateOrder,
} from "../../services/breakfastService";
import {
  BreakfastOrder,
  OrderItemInput,
  PaymentMethod,
  Product,
} from "../../types/breakfast";
import {
  clearSavedEmployee,
  getSavedEmployee,
} from "../../utils/employeeStorage";

import EmployeeHeader from "../../components/employee/EmployeeHeader";
import EmployeeSummary from "../../components/employee/EmployeeSummary";
import EmployeeProductList from "../../components/employee/products/EmployeeProductList";
import PaymentPreference from "../../components/employee/PaymentPreference";
import PlaceOrderButton from "../../components/employee/PlaceOrderButton";
import MyOrderCard from "../../components/employee/MyOrderCard";

export default function EmployeeDashboard() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    employeeId?: string;
    employeeName?: string;
  }>();

  const [employeeId, setEmployeeId] = useState<string>(
    typeof params.employeeId === "string" ? params.employeeId : ""
  );

  const [employeeName, setEmployeeName] = useState<string>(
    typeof params.employeeName === "string" ? params.employeeName : ""
  );

  const [products, setProducts] = useState<Product[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod | null>(null);

  const [productsLoading, setProductsLoading] = useState(true);
  const [orderFetchLoading, setOrderFetchLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [myOrder, setMyOrder] = useState<BreakfastOrder | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Resolve employee identity from route params or local storage
  useEffect(() => {
    let isMounted = true;

    const ensureEmployee = async () => {
      if (employeeId && employeeName) return;

      try {
        const saved = await getSavedEmployee();

        if (!isMounted) return;

        if (saved) {
          setEmployeeId(saved.id);
          setEmployeeName(saved.name);
        } else {
          router.replace("/");
        }
      } catch {
        if (isMounted) {
          router.replace("/");
        }
      }
    };

    void ensureEmployee();

    return () => {
      isMounted = false;
    };
  }, [employeeId, employeeName, router]);

  // Fetch breakfast products
  const fetchProducts = useCallback(async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      Alert.alert(
        "Error",
        getApiErrorMessage(error, "Unable to load breakfast products.")
      );
    } finally {
      setProductsLoading(false);
    }
  }, []);

  // Fetch current employee's order
  const fetchMyOrder = useCallback(async (empId: string) => {
    if (!empId) return;

    try {
      const order = await getMyOrder(empId);
      setMyOrder(order);
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        setMyOrder(null);
      } else {
        Alert.alert(
          "Error",
          getApiErrorMessage(error, "Unable to load your order.")
        );
      }
    } finally {
      setOrderFetchLoading(false);
    }
  }, []);

  // Load products after the component mounts
  useEffect(() => {
    void Promise.resolve().then(() => fetchProducts());
  }, [fetchProducts]);

  // Load employee order when employee ID becomes available
  useEffect(() => {
    if (employeeId) {
      void Promise.resolve().then(() => fetchMyOrder(employeeId));
    }
  }, [employeeId, fetchMyOrder]);

  // Pull-to-refresh
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await Promise.all([
        fetchProducts(),
        employeeId ? fetchMyOrder(employeeId) : Promise.resolve(),
      ]);
    } finally {
      setRefreshing(false);
    }
  }, [employeeId, fetchMyOrder, fetchProducts]);

  // Update selected product quantity
  const handleQuantityChange = (
    productId: string,
    quantity: number
  ) => {
    setQuantities((previous) => ({
      ...previous,
      [productId]: quantity,
    }));
  };

  // Calculate total selected items
  const totalItems = Object.values(quantities).reduce(
    (sum, quantity) => sum + quantity,
    0
  );

  // Calculate total order amount
  const totalAmount = products.reduce((sum, product) => {
    const quantity = quantities[product.id] || 0;

    return sum + Number(product.price) * quantity;
  }, 0);

  // Prepare order items for API
  const buildOrderItems = (): OrderItemInput[] => {
    return products
      .filter((product) => (quantities[product.id] || 0) > 0)
      .map((product) => ({
        productId: product.id,
        quantity: quantities[product.id],
      }));
  };

  // Place a new order
  const handlePlaceOrder = async () => {
    if (!employeeId) {
      Alert.alert("Error", "Employee information is missing.");
      return;
    }

    if (myOrder) {
      Alert.alert(
        "Order Already Exists",
        "You have already placed an order for today."
      );
      return;
    }

    if (totalItems === 0) {
      Alert.alert("Select Products", "Please select at least one product.");
      return;
    }

    if (!paymentMethod) {
      Alert.alert(
        "Payment Preference Required",
        "Please select Cash or Online as your payment preference."
      );
      return;
    }

    try {
      setSubmitting(true);

      const items = buildOrderItems();

      const response = await createOrder(
        employeeId,
        paymentMethod,
        items
      );

      await fetchMyOrder(employeeId);

      setQuantities({});
      setPaymentMethod(null);

      Alert.alert(
        "Order Placed Successfully!",
        `Order ID: #${response.orderId}\nTotal: ₹${Number(
          response.totalAmount
        ).toFixed(2)}\nPayment: ${paymentMethod}`
      );
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 409) {
        await fetchMyOrder(employeeId);

        Alert.alert(
          "Order Already Exists",
          "Your existing order has been loaded."
        );
      } else {
        Alert.alert(
          "Order Failed",
          getApiErrorMessage(
            error,
            "Unable to place your order. Please try again."
          )
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Start editing an existing order
  const handleStartEdit = () => {
    if (!myOrder) return;

    const initialQuantities: Record<string, number> = {};

    for (const item of myOrder.items) {
      initialQuantities[item.productId] = item.quantity;
    }

    setQuantities(initialQuantities);
    setPaymentMethod(myOrder.paymentMethod);
    setIsEditing(true);
  };

  // Cancel order editing
  const handleCancelEdit = () => {
    setIsEditing(false);
    setQuantities({});
    setPaymentMethod(null);
  };

  // Update existing order
  const handleUpdateOrder = async () => {
    if (!myOrder || !employeeId) return;

    if (totalItems === 0) {
      Alert.alert("Select Products", "Please select at least one product.");
      return;
    }

    if (!paymentMethod) {
      Alert.alert(
        "Payment Preference Required",
        "Please select Cash or Online as your payment preference."
      );
      return;
    }

    try {
      setSubmitting(true);

      const items = buildOrderItems();

      await updateOrder(
        String(myOrder.id),
        employeeId,
        paymentMethod,
        items
      );

      await fetchMyOrder(employeeId);

      setIsEditing(false);
      setQuantities({});
      setPaymentMethod(null);

      Alert.alert(
        "Order Updated Successfully!",
        `Total: ₹${totalAmount.toFixed(2)}\nPayment: ${paymentMethod}`
      );
    } catch (error) {
      Alert.alert(
        "Update Failed",
        getApiErrorMessage(error, "Unable to update your order.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Change employee
  const handleChangeEmployee = async () => {
    await clearSavedEmployee();

    router.replace({
      pathname: "/",
      params: { switch: "1" },
    });
  };

  // Navigate to all orders
  const handleViewAllOrders = () => {
    router.push("/view-orders");
  };

  const orderedItemsCount = myOrder
    ? myOrder.items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const showMenuControls =
    !orderFetchLoading && (!myOrder || isEditing);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          colors={["#E87524"]}
          tintColor="#E87524"
        />
      }
    >
      {/* Top Action Bar */}
      <View style={styles.topBar}>
        <Text style={styles.brandText}>🍳 Breakfast Club</Text>

        <Pressable
          style={styles.viewAllButton}
          onPress={handleViewAllOrders}
        >
          <Text style={styles.viewAllText}>View All</Text>
        </Pressable>
      </View>

      <EmployeeHeader
        employeeName={employeeName || "Employee"}
        onChangeEmployee={handleChangeEmployee}
      />

      <EmployeeSummary
        hasOrder={Boolean(myOrder)}
        totalAmount={
          myOrder && !isEditing
            ? Number(myOrder.totalAmount)
            : totalAmount
        }
        totalItems={
          myOrder && !isEditing
            ? orderedItemsCount
            : totalItems
        }
      />

      {orderFetchLoading ? (
        <ActivityIndicator
          size="large"
          color="#E87524"
          style={styles.loader}
        />
      ) : myOrder && !isEditing ? (
        <MyOrderCard
          order={myOrder}
          onEditOrder={handleStartEdit}
        />
      ) : null}

      {showMenuControls && (
        <>
          <View style={styles.productsSection}>
            <Text style={styles.sectionTitle}>
              {isEditing ? "Edit Your Order" : "Breakfast Menu"}
            </Text>

            <Text style={styles.sectionSubtitle}>
              {isEditing
                ? "Adjust your items and payment preference below."
                : "Choose your favourite breakfast items."}
            </Text>

            <EmployeeProductList
              products={products}
              quantities={quantities}
              loading={productsLoading}
              onQuantityChange={handleQuantityChange}
            />
          </View>

          <PaymentPreference
            selectedMethod={paymentMethod}
            onSelect={setPaymentMethod}
          />

          <PlaceOrderButton
            totalAmount={totalAmount}
            totalItems={totalItems}
            loading={submitting}
            isEditing={isEditing}
            onPress={
              isEditing
                ? handleUpdateOrder
                : handlePlaceOrder
            }
            onCancelEdit={
              isEditing ? handleCancelEdit : undefined
            }
          />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8EF",
  },
  content: {
    padding: 20,
    paddingTop: 52,
    paddingBottom: 36,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  brandText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#263238",
  },
  viewAllButton: {
    backgroundColor: "#E87524",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
  },
  viewAllText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  productsSection: {
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#263238",
  },
  sectionSubtitle: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
    marginBottom: 14,
  },
  loader: {
    marginVertical: 24,
  },
});
