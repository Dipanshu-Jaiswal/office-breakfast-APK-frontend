import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { BreakfastOrder } from "../../types/breakfast";

interface MyOrderCardProps {
  order: BreakfastOrder;
  onEditOrder?: () => void;
}

export default function MyOrderCard({ order, onEditOrder }: MyOrderCardProps) {
  const formattedDate = String(order.orderDate).slice(0, 10);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Breakfast Order</Text>
          <Text style={styles.orderDate}>Date: {formattedDate}</Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>Placed</Text>
        </View>
      </View>

      <View style={styles.itemsSection}>
        <Text style={styles.sectionTitle}>Ordered Items</Text>

        {order.items.map((item) => (
          <View key={item.productId} style={styles.itemRow}>
            <View style={styles.itemDetails}>
              <Text style={styles.itemName}>{item.productName}</Text>

              <Text style={styles.itemQuantity}>
                ₹{Number(item.price).toFixed(2)} × {item.quantity}
              </Text>
            </View>

            <Text style={styles.itemTotal}>
              ₹{Number(item.lineTotal).toFixed(2)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <View>
          <Text style={styles.label}>Payment Preference</Text>
          <Text style={styles.paymentMethod}>{order.paymentMethod}</Text>
        </View>

        <View style={styles.totalContainer}>
          <Text style={styles.label}>Total Amount</Text>
          <Text style={styles.totalAmount}>
            ₹{Number(order.totalAmount).toFixed(2)}
          </Text>
        </View>
      </View>

      {onEditOrder && (
        <TouchableOpacity style={styles.editButton} onPress={onEditOrder}>
          <Text style={styles.editButtonText}>Edit Order</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginTop: 4,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F1E6D8",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#263238",
  },
  orderDate: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
  },
  badge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: "#15803D",
    fontSize: 12,
    fontWeight: "700",
  },
  itemsSection: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#263238",
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
  },
  itemQuantity: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 3,
  },
  itemTotal: {
    fontSize: 14,
    fontWeight: "700",
    color: "#263238",
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#F1E6D8",
    paddingTop: 16,
    marginTop: 4,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 12,
    color: "#64748B",
  },
  paymentMethod: {
    fontSize: 14,
    fontWeight: "700",
    color: "#E87524",
    marginTop: 4,
  },
  totalContainer: {
    alignItems: "flex-end",
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: "800",
    color: "#E87524",
    marginTop: 4,
  },
  editButton: {
    marginTop: 18,
    backgroundColor: "#FFF4EC",
    borderWidth: 1.5,
    borderColor: "#E87524",
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
  },
  editButtonText: {
    color: "#E87524",
    fontSize: 15,
    fontWeight: "700",
  },
});
