import React from "react";
import { 
  Pill, 
  Wallet, 
  AlertCircle, 
  TrendingUp,
  History
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Medicine, Budget } from "@/src/types";

interface DashboardUIProps {
  medicines: Medicine[];
  budgets: Budget[];
}

export default function DashboardUI({ medicines, budgets }: DashboardUIProps) {
  const lowStock = medicines.filter(m => m.stock <= m.minStock).length;
  const totalBudgetLimit = budgets.reduce((acc, curr) => acc + curr.limit, 0);
  const totalSpent = budgets.reduce((acc, curr) => acc + curr.spent, 0);
  const budgetPercentage = totalBudgetLimit > 0 ? (totalSpent / totalBudgetLimit) * 100 : 0;

  const formatIDR = (value: number) => 
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border border-slate-200 shadow-sm rounded-xl overflow-hidden bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Sediaan</CardTitle>
            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-md">
              <Pill className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-slate-900">{medicines.length} Item</div>
            <p className="text-[9px] text-slate-400 mt-1 font-medium">Monitoring stok aktif real-time</p>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm rounded-xl overflow-hidden bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Stok Menipis</CardTitle>
            <div className={`p-1.5 rounded-md ${lowStock > 0 ? "bg-red-50 text-red-600" : "bg-slate-50 text-slate-400"}`}>
              <AlertCircle className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-black ${lowStock > 0 ? "text-red-500" : "text-slate-900"}`}>{lowStock} Alert</div>
            <p className="text-[9px] text-slate-400 mt-1 font-medium italic">Butuh tindakan pengadaan</p>
          </CardContent>
        </Card>

        <Card className="border border-slate-200 shadow-sm rounded-xl overflow-hidden bg-white col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Realisasi Anggaran Tahunan</CardTitle>
            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-md">
              <Wallet className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <div className="text-2xl font-black text-slate-900">
                  {formatIDR(totalSpent)}
                </div>
                <p className="text-[9px] text-slate-400 font-medium">Alokasi Total: {formatIDR(totalBudgetLimit)}</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-blue-600">{budgetPercentage.toFixed(1)}%</span>
              </div>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${budgetPercentage}%` }}
                className={`h-full rounded-full ${budgetPercentage > 90 ? "bg-red-500" : "bg-blue-600"}`}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border border-slate-200 shadow-sm rounded-xl bg-white p-6">
          <CardHeader className="px-0 pt-0 pb-6 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-bold text-slate-800">Prinsip Pengadaan Pharmaceutical</CardTitle>
          </CardHeader>
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-600/10 flex items-center justify-center shrink-0">
                <div className="w-2 h-2 rounded-full bg-blue-600" />
              </div>
              <div>
                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Ektifitas & Efisiensi</h5>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">Penyediaan obat yang tepat jenis dan jumlah sesuai peramalan pola konsumsi data historis.</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-none shadow-xl rounded-xl bg-indigo-950 p-8 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full -mr-32 -mt-32 blur-[100px] opacity-20 transition-transform duration-700 group-hover:scale-150" />
          <div className="relative z-10 flex flex-col h-full space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-indigo-500/20 border border-indigo-400/20 w-fit">
              <TrendingUp className="w-3 h-3 text-indigo-300" />
              <span className="text-[9px] font-bold uppercase tracking-widest text-indigo-200">Forecasting AI Luna</span>
            </div>
            
            <h3 className="text-2xl font-bold leading-tight">Prediksi Rencana Belanja<br/>Bulan Depan</h3>
            <p className="text-indigo-200/60 text-xs font-medium leading-relaxed max-w-sm">
              Analisa item fast-moving untuk mengamankan buffer stock triwulan sesuai regulasi sediaan publik.
            </p>
            
            <div className="mt-auto pt-6 flex items-center gap-4">
              <Button size="sm" className="rounded-md bg-amber-400 text-indigo-950 font-bold px-6 hover:bg-amber-300 border-none shadow-lg shadow-amber-900/20">Mulai Analisis</Button>
              <span className="text-[9px] text-indigo-400 font-bold uppercase tracking-widest">34 Item Siap Dianalisa</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
