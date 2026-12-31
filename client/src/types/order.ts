import { Shop } from "@/types/shop";

export interface OrderMedicine {
  id: number;
  name: string;
  power: number;
  company: string;
}

export interface OrderCartItem {
  medicine: OrderMedicine;
  lastUpdatedBy: string;
  quantity: number;
}

export interface Order {
  id: string;
  title: string;
  status: string;
  shop: Shop;
  cartItems: OrderCartItem[];
  total: number;
}
