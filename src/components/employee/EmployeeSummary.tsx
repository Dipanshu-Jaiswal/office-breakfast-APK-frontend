import { View, Text, StyleSheet } from "react-native";

interface EmployeeSummaryProps {
  hasOrder: boolean;
  totalAmount: number;
  totalItems: number;
}

export default function EmployeeSummary({
  hasOrder,
  totalAmount,
  totalItems,
}: EmployeeSummaryProps) {
  const today = new Date().toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.heading}>Today&apos;s Breakfast</Text>
          <Text style={styles.date}>{today}</Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            hasOrder ? styles.orderedBadge : styles.pendingBadge,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              hasOrder ? styles.orderedText : styles.pendingText,
            ]}
          >
            {hasOrder ? "Order Placed" : "Not Ordered Yet"}
          </Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{totalItems}</Text>
          <Text style={styles.statLabel}>Total Items</Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.statBox}>
          <Text style={styles.statValue}>₹{totalAmount.toFixed(2)}</Text>
          <Text style={styles.statLabel}>Total Amount</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: "#263238",
  },
  date: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  orderedBadge: {
    backgroundColor: "#DCFCE7",
  },
  pendingBadge: {
    backgroundColor: "#FEF3C7",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  orderedText: {
    color: "#15803D",
  },
  pendingText: {
    color: "#B45309",
  },
  statsContainer: {
    flexDirection: "row",
    marginTop: 18,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#F1E6D8",
  },
  statBox: {
    flex: 1,
  },
  statValue: {
    fontSize: 21,
    fontWeight: "800",
    color: "#E87524",
  },
  statLabel: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
  },
  separator: {
    width: 1,
    backgroundColor: "#F1E6D8",
    marginHorizontal: 15,
  },
});
