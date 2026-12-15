
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";

import {
  findOrCreateEmployee,
  getApiErrorMessage,
} from "../../services/breakfastService";

export default function NameScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    const trimmedName = name.trim().replace(/\s+/g, " ");

    if (!trimmedName) {
      Alert.alert("Name required", "Please enter your name.");
      return;
    }

    try {
      setLoading(true);

      const employee = await findOrCreateEmployee(trimmedName);

      router.replace({
        pathname: "/dashboard",
        params: {
          employeeId: String(employee.id),
          employeeName: employee.name,
        },
      });
    } catch (error: unknown) {
      Alert.alert(
        "Error",
        getApiErrorMessage(error, "Unable to connect to server.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <Text style={styles.emoji}>🍳</Text>

        <Text style={styles.title}>Office Breakfast Club</Text>

        <Text style={styles.subtitle}>
          Fresh breakfast, happy mornings!
        </Text>

        <View style={styles.card}>
          <Text style={styles.heading}>Welcome!</Text>

          <Text style={styles.description}>
            Enter your name to order today breakfast.
          </Text>

          <Text style={styles.label}>Your Name</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            returnKeyType="done"
            editable={!loading}
            onSubmitEditing={handleContinue}
          />

          <Pressable
            style={[styles.button, loading && styles.disabledButton]}
            onPress={handleContinue}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>Continue</Text>
            )}
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8EF",
    justifyContent: "center",
    padding: 24,
  },
  content: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
  },
  emoji: {
    fontSize: 54,
    textAlign: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
    color: "#263238",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#777",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 32,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 18,
    elevation: 3,
  },
  heading: {
    fontSize: 23,
    fontWeight: "700",
    color: "#263238",
  },
  description: {
    fontSize: 14,
    color: "#777",
    marginTop: 8,
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: "#222",
  },
  button: {
    height: 50,
    backgroundColor: "#E87524",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
