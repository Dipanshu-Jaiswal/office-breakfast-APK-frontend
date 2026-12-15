import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

interface PlaceOrderButtonProps {
  totalAmount: number;
  totalItems: number;
  loading: boolean;
  isEditing?: boolean;
  onPress: () => void;
  onCancelEdit?: () => void;
}

export default function PlaceOrderButton({
  totalAmount,
  totalItems,
  loading,
  isEditing = false,
  onPress,
  onCancelEdit,
}: PlaceOrderButtonProps) {
  const isDisabled = totalItems === 0 || loading;

  return (
    <View style={styles.container}>
      <View style={styles.summary}>
        <View>
          <Text style={styles.label}>Total Items</Text>
          <Text style={styles.value}>{totalItems}</Text>
        </View>

        <View style={styles.amountContainer}>
          <Text style={styles.label}>Total Amount</Text>
          <Text style={styles.amount}>₹{totalAmount.toFixed(2)}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.button, isDisabled && styles.disabledButton]}
        onPress={onPress}
        disabled={isDisabled}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            {isEditing ? "Save Changes" : "Place Order"}
          </Text>
        )}
      </TouchableOpacity>

      {isEditing && onCancelEdit && (
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={onCancelEdit}
          disabled={loading}
        >
          <Text style={styles.cancelButtonText}>Cancel Editing</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginTop: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    color: "#64748B",
  },
  value: {
    fontSize: 20,
    fontWeight: "700",
    color: "#263238",
    marginTop: 4,
  },
  amountContainer: {
    alignItems: "flex-end",
  },
  amount: {
    fontSize: 20,
    fontWeight: "800",
    color: "#E87524",
    marginTop: 4,
  },
  button: {
    backgroundColor: "#E87524",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#CBD5E1",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  cancelButton: {
    marginTop: 10,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#64748B",
  },
});
