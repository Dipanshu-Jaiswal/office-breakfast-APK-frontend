import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { Product } from "../../../types/breakfast";
import EmployeeProductCard from "./EmployeeProductCard";

interface EmployeeProductListProps {
  products: Product[];
  quantities: Record<string, number>;
  loading: boolean;
  onQuantityChange: (productId: string, quantity: number) => void;
}

export default function EmployeeProductList({
  products,
  quantities,
  loading,
  onQuantityChange,
}: EmployeeProductListProps) {
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#E87524" />
        <Text style={styles.message}>Loading breakfast products...</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <EmployeeProductCard
          product={item}
          quantity={quantities[item.id] || 0}
          onQuantityChange={onQuantityChange}
        />
      )}
      showsVerticalScrollIndicator={false}
      scrollEnabled={false}
      ListEmptyComponent={
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🍽️</Text>
          <Text style={styles.emptyTitle}>No products available</Text>
          <Text style={styles.message}>Please check again later.</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  loader: {
    paddingVertical: 40,
    alignItems: "center",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 35,
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#263238",
  },
  message: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 8,
    textAlign: "center",
  },
});
