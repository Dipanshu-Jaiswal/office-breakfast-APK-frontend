import { View, Text, Pressable, StyleSheet } from "react-native";

interface EmployeeHeaderProps {
  employeeName: string;
  onChangeEmployee?: () => void;
}

export default function EmployeeHeader({
  employeeName,
  onChangeEmployee,
}: EmployeeHeaderProps) {
  const firstLetter = employeeName.trim().charAt(0).toUpperCase() || "E";

  return (
    <View style={styles.container}>
      <View style={styles.details}>
        <Text style={styles.greeting}>Welcome back,</Text>
        <Text style={styles.name}>{employeeName}!</Text>
        <Text style={styles.subtitle}>Office Breakfast Club</Text>
      </View>

      <View style={styles.rightSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{firstLetter}</Text>
        </View>
        {onChangeEmployee && (
          <Pressable
            style={styles.switchButton}
            onPress={onChangeEmployee}
            hitSlop={8}
          >
            <Text style={styles.switchText}>Switch</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  details: {
    flex: 1,
  },
  greeting: {
    fontSize: 13,
    color: "#64748B",
  },
  name: {
    fontSize: 22,
    fontWeight: "800",
    color: "#263238",
    marginTop: 2,
  },
  subtitle: {
    fontSize: 12,
    color: "#E87524",
    fontWeight: "600",
    marginTop: 4,
  },
  rightSection: {
    alignItems: "center",
    marginLeft: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E87524",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "700",
  },
  switchButton: {
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  switchText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#E87524",
  },
});
