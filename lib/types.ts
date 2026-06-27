export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  barcode?: string;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  productName: string;
  quantity: number;
  priceAtSale: number;
}

export interface TransactionItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  priceAtSale: number;
}

export interface Transaction {
  id: string;
  total: number;
  paidAmount: number;
  change: number;
  createdAt: string;
  items: TransactionItem[];
}
