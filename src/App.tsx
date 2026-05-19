import React from "react";
import { 
  Pill, 
  LayoutDashboard, 
  Box, 
  Wallet, 
  ClipboardList, 
  ShoppingCart,
  Menu,
  ChevronRight,
  Bell,
  MoreVertical,
  TrendingUp,
  AlertCircle,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { NAVIGATION } from "./types";
import { usePharmaData } from "./hooks";

// Import custom components
import DashboardView from "./components/DashboardUI";
import Inventory from "./components/Inventory";
import BudgetView from "./components/Budget";
import ProcurementView from "./components/Procurement";
import AuditLog from "./components/AuditLog";

export default function App() {
  const [activeTab, setActiveTab] = React.useState("dashboard");
  const { medicines, mutations, budgets, procurements, loading } = usePharmaData();

  // Low stock notification logic
  React.useEffect(() => {
    if (loading) return;
    const lowStockItems = medicines.filter(m => m.stock <= m.minStock);
    if (lowStockItems.length > 0) {
      toast.error(`Peringatan: Ada ${lowStockItems.length} item stok menipis!`, {
        description: "Segera lakukan pengadaan obat.",
        duration: 5000,
      });
    }
  }, [medicines.length, loading]);

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50 medical-grid space-y-6">
        <div className="p-4 bg-teal-600 rounded-2xl shadow-2xl shadow-teal-200 animate-bounce">
          <Pill className="w-12 h-12 text-white" />
        </div>
        <div className="flex flex-col items-center space-y-2">
           <h1 className="text-2xl font-black text-slate-800 tracking-tighter">PHARMA-Q</h1>
           <div className="flex items-center gap-2">
              <Loader2 className="w-3 h-3 text-teal-600 animate-spin" />
              <p className="text-[10px] text-teal-600 font-black uppercase tracking-[0.2em]">Menyambungkan Basis Data Real-time...</p>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden medical-grid">
      <Toaster position="top-right" richColors />
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shadow-xl z-20 shrink-0">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white shadow-lg shadow-blue-900/50">
              P
            </div>
            <div>
              <h1 className="text-sm font-bold text-white tracking-tight leading-none">PharmaFinance</h1>
              <p className="text-[9px] uppercase font-bold text-slate-500 mt-1 tracking-widest">Public Procurement</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto mt-4">
          <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-4 px-2">Dashboard Utama</div>
          {NAVIGATION.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive 
                    ? "bg-blue-600/10 text-blue-400 border border-blue-500/20" 
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                }`}
              >
                <Icon className={`w-4 h-4 transition-transform duration-200 ${isActive ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300"}`} />
                <span className="font-semibold text-xs tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-800 ring-2 ring-slate-800 border border-slate-700 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-200 truncate">Apoteker P.J.</p>
              <p className="text-[10px] text-slate-500 truncate mt-0.5">Drs. Bambang H., Apt.</p>
            </div>
            <MoreVertical className="w-3 h-3 text-slate-600 ml-auto" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-slate-50">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between z-10 shrink-0 sticky top-0 shadow-sm">
          <div className="flex items-center gap-4">
            <span className="text-slate-400 italic text-xs font-medium">Regulasi: PMK 5/2024 Compliance</span>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 uppercase tracking-wider">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              SISTEM REAL-TIME AKTIF
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Saldo E-Katalog</span>
              <span className="font-black text-slate-700 text-sm">Rp 1.450.000.000</span>
            </div>
            <div className="h-4 w-[1px] bg-slate-200" />
            <div className="relative">
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-100 flex items-center justify-center p-0 w-8 h-8">
                <Bell className="w-4 h-4 text-slate-400" />
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 text-white text-[8px] rounded-full flex items-center justify-center font-bold border-2 border-white">3</span>
              </Button>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 p-8 overflow-y-auto scroll-smooth bg-slate-50/50">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="max-w-7xl mx-auto"
            >
              {activeTab === "dashboard" && <DashboardView medicines={medicines} budgets={budgets} />}
              {activeTab === "inventory" && <Inventory medicines={medicines} />}
              {activeTab === "budget" && <BudgetView budgets={budgets} />}
              {activeTab === "procurement" && <ProcurementView procurements={procurements} medicines={medicines} />}
              {activeTab === "audit" && <AuditLog mutations={mutations} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}


function DashboardUI({ medicines, budgets }: { medicines: any[], budgets: any[] }) {
  const lowStock = medicines.filter(m => m.stock <= m.minStock).length;
  const totalBudgetLimit = budgets.reduce((acc, curr) => acc + curr.limit, 0);
  const totalSpent = budgets.reduce((acc, curr) => acc + curr.spent, 0);
  const budgetPercentage = totalBudgetLimit > 0 ? (totalSpent / totalBudgetLimit) * 100 : 0;

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white group hover:translate-y-[-4px] transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Item Obat</CardTitle>
            <div className="p-2 bg-teal-50 text-teal-600 rounded-lg group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
              <Pill className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-800">{medicines.length}</div>
            <p className="text-[10px] text-slate-400 mt-1 font-medium italic">Sesuai data ketersediaan terkini</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white group hover:translate-y-[-4px] transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-wider">Stok Menipis</CardTitle>
            <div className={`p-2 rounded-lg transition-colors duration-300 ${lowStock > 0 ? "bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white" : "bg-slate-50 text-slate-400"}`}>
              <AlertCircle className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-black ${lowStock > 0 ? "text-red-500" : "text-slate-800"}`}>{lowStock}</div>
            <p className="text-[10px] text-slate-400 mt-1 font-medium italic">Membutuhkan perhatian segera</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden bg-white group hover:translate-y-[-4px] transition-all duration-300 col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status Anggaran (Efisiensi)</CardTitle>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
              <Wallet className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <div className="text-2xl font-black text-slate-800">
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(totalSpent)}
                </div>
                <p className="text-[10px] text-slate-400 font-medium italic">Telah terealisasi dari {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(totalBudgetLimit)}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-black text-blue-600">{budgetPercentage.toFixed(1)}%</span>
              </div>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${budgetPercentage}%` }}
                className={`h-full rounded-full ${budgetPercentage > 90 ? "bg-red-500" : "bg-blue-500"}`}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Placeholder for charts or tables */}
        <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl bg-white p-6">
          <CardHeader className="px-0 pt-0 pb-6 flex flex-row items-center justify-between">
            <CardTitle className="text-base font-bold text-slate-800">Ringkasan Mutasi Terakhir</CardTitle>
            <Button variant="default" size="sm" className="rounded-full bg-slate-900 px-4 h-8 text-[11px] font-bold uppercase tracking-wider">Lihat Log Audit</Button>
          </CardHeader>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100/50 group hover:bg-white hover:shadow-lg hover:shadow-slate-100 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 font-bold group-hover:bg-teal-50 group-hover:text-teal-600 group-hover:border-teal-100 transition-all">
                  #{i}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800">Paracetamol 500mg (Generik)</p>
                  <p className="text-[10px] text-slate-500 font-medium">Masuk • 10 Karton • Admin: Budi</p>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-[10px] font-bold border-teal-200 bg-teal-50 text-teal-700">Audit Verifikasi</Badge>
                  <p className="text-[10px] text-slate-400 mt-1">2 Menit Lalu</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl bg-teal-900 p-8 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl transition-transform duration-700 group-hover:scale-150" />
          <div className="relative z-10 flex flex-col h-full">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-800/80 border border-white/10 w-fit mb-6">
              <TrendingUp className="w-3 h-3 text-teal-300" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-teal-100">Rantai Pasok AI</span>
            </div>
            
            <h3 className="text-2xl font-black mb-4 leading-tight">Peramalan Kebutuhan<br/>Sediaan Farmasi</h3>
            <p className="text-teal-200/80 text-sm font-medium mb-8 leading-relaxed max-w-sm">
              Gunakan kecerdasan buatan untuk memperkirakan pola kebutuhan bulanan agar pengadaan lebih efisien dan terarah.
            </p>
            
            <div className="mt-auto flex items-center gap-4 pt-6 border-t border-white/5">
              <Button className="rounded-full bg-white text-teal-900 font-bold px-6 hover:bg-teal-50">Cek Rekomendasi</Button>
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-teal-900 bg-teal-800 flex items-center justify-center text-[10px] font-bold">A{i}</div>
                ))}
              </div>
              <span className="text-[10px] text-teal-400 font-bold uppercase tracking-wider">Tersedia untuk 34 Item</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

