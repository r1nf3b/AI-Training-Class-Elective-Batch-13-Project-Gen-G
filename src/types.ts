import { 
  Pill, 
  LayoutDashboard, 
  Box, 
  Wallet, 
  ClipboardList, 
  Search, 
  AlertCircle, 
  TrendingUp,
  ShoppingCart
} from "lucide-react";

export const NAVIGATION = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "inventory", label: "Stok Obat", icon: Box },
  { id: "budget", label: "Anggaran", icon: Wallet },
  { id: "procurement", label: "Pengadaan", icon: ShoppingCart },
  { id: "audit", label: "Audit Mutasi", icon: ClipboardList },
];

export const MEDICINE_TYPES = ["Generik", "Paten"] as const;

export const PROCUREMENT_METHODS = [
  "Tender", 
  "Pemilihan Langsung", 
  "Pengadaan Langsung", 
  "e-Purchasing", 
  "Swakelola"
] as const;

export interface Medicine {
  id: string;
  name: string;
  type: typeof MEDICINE_TYPES[number];
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  expiryDate: string;
  price: number;
  lastUpdated: string;
}

export interface Budget {
  id: string;
  aspect: string;
  limit: number;
  spent: number;
  period: string;
}

export interface Mutation {
  id: string;
  medicineId: string;
  medicineName: string;
  quantity: number;
  type: "Masuk" | "Keluar" | "Retur" | "Penyesuaian";
  timestamp: string;
  note: string;
  userId: string;
}

export interface Procurement {
  id: string;
  method: typeof PROCUREMENT_METHODS[number];
  status: "Draft" | "Diajukan" | "Selesai";
  items: any[];
  totalCost: number;
  eKatalogRef: string;
  createdAt: string;
}
