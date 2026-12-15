export type PaymentMethod = "Cash" | "Online";

export interface Employee {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  price: string;
}

export interface OrderItemInput {
  productId: string;
  quantity: number;
}

export interface BreakfastOrderItem {
  productId: string;
  productName: string;
  price: string;
  quantity: number;
  lineTotal: string;
}

export interface BreakfastOrder {
  id: string;
  employeeId: string;
  paymentMethod: PaymentMethod;
  totalAmount: string;
  orderDate: string;
  items: BreakfastOrderItem[];
}

export interface AllOrderItem {
  productId?: string;
  productName: string;
  quantity: number;
}

export interface AllOrder {
  id: string;
  employeeId?: string;
  employeeName?: string;
  employee?: {
    id?: string;
    name: string;
  };
  paymentMethod: PaymentMethod;
  orderDate?: string;
  totalAmount?: string;
  items?: AllOrderItem[];
  productName?: string;
  quantity?: number;
}
