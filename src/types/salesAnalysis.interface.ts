import { OrderForAnalysis } from "@/types/order.interface";

export interface SalesAnalysis {
  orders: OrderForAnalysis[];
  productQuantity: number;
  totalSales: number;
}
