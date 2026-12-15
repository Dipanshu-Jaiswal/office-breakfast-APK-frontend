import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
import { Employee } from "../types/breakfast";

const EMPLOYEE_STORAGE_KEY = "office_breakfast_employee";

/**
 * Persist the active employee locally so returning users go straight to the dashboard.
 */
export const saveEmployee = async (employee: Employee): Promise<void> => {
  const serialized = JSON.stringify(employee);
  if (Platform.OS === "web") {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(EMPLOYEE_STORAGE_KEY, serialized);
    }
    return;
  }
  await SecureStore.setItemAsync(EMPLOYEE_STORAGE_KEY, serialized);
};

/**
 * Load the persisted employee if available.
 */
export const getSavedEmployee = async (): Promise<Employee | null> => {
  try {
    let raw: string | null = null;
    if (Platform.OS === "web") {
      raw =
        typeof localStorage !== "undefined"
          ? localStorage.getItem(EMPLOYEE_STORAGE_KEY)
          : null;
    } else {
      raw = await SecureStore.getItemAsync(EMPLOYEE_STORAGE_KEY);
    }

    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Employee>;
    if (parsed?.id && parsed?.name) {
      return { id: String(parsed.id), name: String(parsed.name) };
    }
    return null;
  } catch {
    return null;
  }
};

/**
 * Clear the persisted employee when switching employees.
 */
export const clearSavedEmployee = async (): Promise<void> => {
  if (Platform.OS === "web") {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(EMPLOYEE_STORAGE_KEY);
    }
    return;
  }
  await SecureStore.deleteItemAsync(EMPLOYEE_STORAGE_KEY);
};
