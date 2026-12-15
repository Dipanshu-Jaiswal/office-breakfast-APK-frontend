import { isAxiosError } from "axios";
import api from "./api";
import {
  AllOrder,
  BreakfastOrder,
  Employee,
  OrderItemInput,
  PaymentMethod,
  Product,
} from "../types/breakfast";

export type {
  AllOrder,
  BreakfastOrder,
  Employee,
  OrderItemInput,
  PaymentMethod,
  Product,
};

export interface OrderMutationResponse {
  success: boolean;
  message: string;
  orderId: string | number;
  totalAmount: number;
}

/**
 * Extract a readable error message from an API or network error.
 */
export const getApiErrorMessage = (
  error: unknown,
  fallback = "Something went wrong. Please try again."
): string => {
  if (isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string; error?: string }
      | undefined;

    if (data?.message) return data.message;
    if (data?.error) return data.error;
    if (error.message) return error.message;
  } else if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
};

// Find or create employee
export const findOrCreateEmployee = async (
  name: string
): Promise<Employee> => {
  const response = await api.post<{ employee: Employee }>("/employees", {
    name,
  });

  return response.data.employee;
};

// Get all breakfast products
export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get<{ products: Product[] }>("/products");

  return response.data.products ?? [];
};

// Place a new order
export const createOrder = async (
  employeeId: string,
  paymentMethod: PaymentMethod,
  items: OrderItemInput[]
): Promise<OrderMutationResponse> => {
  const response = await api.post<OrderMutationResponse>("/orders", {
    employeeId,
    paymentMethod,
    items,
  });

  return response.data;
};

// Get employee's today's order
export const getMyOrder = async (
  employeeId: string
): Promise<BreakfastOrder | null> => {
  const response = await api.get<{ order: BreakfastOrder | null }>(
    "/orders/my-order",
    {
      params: { employeeId },
    }
  );

  return response.data.order ?? null;
};

// Update existing order
export const updateOrder = async (
  orderId: string,
  employeeId: string,
  paymentMethod: PaymentMethod,
  items: OrderItemInput[]
): Promise<OrderMutationResponse> => {
  const response = await api.put<OrderMutationResponse>(
    `/orders/${orderId}`,
    {
      employeeId,
      paymentMethod,
      items,
    }
  );

  return response.data;
};

// Get all employees' today's orders
export const getAllOrders = async (): Promise<AllOrder[]> => {
  const response = await api.get<{ orders: AllOrder[] }>("/orders");

  return response.data.orders ?? [];
};
