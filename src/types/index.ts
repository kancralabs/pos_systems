export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
  barcode: string;
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Invoice {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  tax: number;
  subtotal: number;
  customerName?: string;
  customerPhone?: string;
}

export interface SalesStats {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  todaySales: number;
  dailySales: { date: string; sales: number }[];
  topProducts: { product: Product; sold: number }[];
}

export interface StockAdjustment {
  id: string;
  productId: string;
  productName: string;
  previousStock: number;
  newStock: number;
  adjustment: number;
  reason: string;
  date: string;
}