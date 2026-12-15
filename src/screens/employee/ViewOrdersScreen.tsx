
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";

import {
  getAllOrders,
  getApiErrorMessage,
} from "../../services/breakfastService";
import { AllOrder } from "../../types/breakfast";

export default function ViewOrdersScreen() {
  const router = useRouter();

  const [orders, setOrders] = useState<AllOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      setErrorMessage(null);

      const data = await getAllOrders();
      setOrders(data);
    } catch (error) {
      setErrorMessage(
        getApiErrorMessage(error, "Unable to load today's orders.")
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Load orders when screen mounts
  useEffect(() => {
    void Promise.resolve().then(() => fetchOrders());
  }, [fetchOrders]);

  // Pull-to-refresh
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    void fetchOrders();
  }, [fetchOrders]);

  // Retry loading orders
  const handleRetry = () => {
    setLoading(true);
    void fetchOrders();
  };

  const renderOrderCard = ({ item }: { item: AllOrder }) => {
    const employeeName =
      item.employeeName || item.employee?.name || "Employee";

    const orderItems =
      item.items && item.items.length > 0
        ? item.items
        : item.productName
          ? [
              {
                productName: item.productName,
                quantity: item.quantity ?? 1,
              },
            ]
          : [];

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.employeeName}>{employeeName}</Text>

          <View style={styles.paymentBadge}>
            <Text style={styles.paymentText}>
              {item.paymentMethod || "Not specified"}
            </Text>
          </View>
        </View>

        <View style={styles.itemsList}>
          {orderItems.map((orderItem, index) => (
            <View
              key={`${item.id ?? employeeName}-${orderItem.productId ?? orderItem.productName}-${index}`}
              style={styles.itemRow}
            >
              <Text style={styles.productName}>
                {orderItem.productName}
              </Text>

              <Text style={styles.quantity}>
                × {orderItem.quantity}
              </Text>
            </View>
          ))}

          {orderItems.length === 0 && (
            <Text style={styles.stateMessage}>
              No product details available.
            </Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        <Text style={styles.title}>Todays Orders</Text>

        <View style={styles.headerSpacer} />
      </View>

      {loading ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color="#E87524" />

          <Text style={styles.stateMessage}>
            Loading todays orders...
          </Text>
        </View>
      ) : errorMessage ? (
        <View style={styles.centerState}>
          <Text style={styles.emptyEmoji}>⚠️</Text>

          <Text style={styles.emptyTitle}>
            Could not load orders
          </Text>

          <Text style={styles.stateMessage}>
            {errorMessage}
          </Text>

          <Pressable
            style={styles.retryButton}
            onPress={handleRetry}
          >
            <Text style={styles.retryText}>Try Again</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item, index) => String(item.id ?? index)}
          renderItem={renderOrderCard}
          contentContainerStyle={[
            styles.listContent,
            orders.length === 0 && styles.emptyListContent,
          ]}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={["#E87524"]}
              tintColor="#E87524"
            />
          }
          ListEmptyComponent={
            <View style={styles.centerState}>
              <Text style={styles.emptyEmoji}>🍽️</Text>

              <Text style={styles.emptyTitle}>
                No orders yet today
              </Text>

              <Text style={styles.stateMessage}>
                Orders placed by employees will appear here.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8EF",
    paddingTop: 52,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  backButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    elevation: 1,
  },
  backText: {
    color: "#E87524",
    fontSize: 13,
    fontWeight: "700",
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#263238",
  },
  headerSpacer: {
    width: 64,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1E6D8",
  },
  employeeName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#263238",
    flex: 1,
    marginRight: 10,
  },
  paymentBadge: {
    backgroundColor: "#FFF4EC",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  paymentText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#E87524",
  },
  itemsList: {
    marginTop: 10,
    gap: 6,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  productName: {
    fontSize: 14,
    color: "#334155",
    fontWeight: "500",
  },
  quantity: {
    fontSize: 14,
    fontWeight: "700",
    color: "#263238",
  },
  centerState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 42,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#263238",
  },
  stateMessage: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 8,
    textAlign: "center",
  },
  retryButton: {
    marginTop: 16,
    backgroundColor: "#E87524",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
