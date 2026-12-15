import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { PaymentMethod } from "../../types/breakfast";

export type { PaymentMethod };

interface PaymentPreferenceProps {
  selectedMethod: PaymentMethod | null;
  onSelect: (method: PaymentMethod) => void;
}

const PAYMENT_OPTIONS: { method: PaymentMethod; emoji: string }[] = [
  { method: "Cash", emoji: "💵" },
  { method: "Online", emoji: "📱" },
];

export default function PaymentPreference({
  selectedMethod,
  onSelect,
}: PaymentPreferenceProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Payment Preference</Text>

      <Text style={styles.subtitle}>
        Choose how you prefer to pay for breakfast (required).
      </Text>

      <View style={styles.options}>
        {PAYMENT_OPTIONS.map(({ method, emoji }) => {
          const isSelected = selectedMethod === method;
          return (
            <TouchableOpacity
              key={method}
              style={[styles.option, isSelected && styles.selectedOption]}
              onPress={() => onSelect(method)}
            >
              <Text style={styles.emoji}>{emoji}</Text>

              <Text
                style={[styles.optionText, isSelected && styles.selectedText]}
              >
                {method}
              </Text>

              {isSelected && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginTop: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#263238",
  },
  subtitle: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
    marginBottom: 14,
  },
  options: {
    flexDirection: "row",
    gap: 12,
  },
  option: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  selectedOption: {
    borderColor: "#E87524",
    backgroundColor: "#FFF4EC",
  },
  emoji: {
    fontSize: 19,
  },
  optionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
  },
  selectedText: {
    color: "#E87524",
    fontWeight: "700",
  },
  checkmark: {
    fontSize: 15,
    fontWeight: "700",
    color: "#E87524",
  },
});
