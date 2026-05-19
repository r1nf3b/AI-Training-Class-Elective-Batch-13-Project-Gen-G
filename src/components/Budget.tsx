import React from "react";
import { 
  Plus, 
  Wallet, 
  PieChart, 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingUp,
  RotateCcw,
  AlertTriangle
} from "lucide-react";
import { Budget } from "@/src/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';

interface BudgetProps {
  budgets: Budget[];
}

export default function BudgetView({ budgets }: BudgetProps) {
  const totalLimit = budgets.reduce((acc, b) => acc + b.limit, 0);
  const totalSpent = budgets.reduce((acc, b) => acc + b.spent, 0);
  const remaining = totalLimit - totalSpent;

  const chartData = budgets.map(b => ({
    name: b.aspect,
    realisasi: b.spent,
    sisa: b.limit - b.spent,
    percentage: (b.spent / b.limit) * 100
  }));

  const formatIDR = (value: number) => 
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="space-y-8">
      {/* Header Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border border-slate-200 shadow-sm rounded-xl bg-white p-6 relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-md">
                <TrendingUp className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Anggaran Pagu</span>
            </div>
            <div className="text-3xl font-black text-slate-900 tracking-tight">{formatIDR(totalLimit)}</div>
            <div className="flex items-center gap-2 mt-2 text-emerald-600">
              <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">+2.4% PROYEKSI</span>
            </div>
          </div>
        </Card>

        <Card className="border border-slate-200 shadow-sm rounded-xl bg-white p-6 relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-1.5 bg-blue-50 text-blue-600 rounded-md">
                <Wallet className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Realisasi Saat Ini</span>
            </div>
            <div className="text-3xl font-black text-slate-900 tracking-tight">{formatIDR(totalSpent)}</div>
            <div className="flex items-center gap-2 mt-2 text-slate-400">
              <span className="text-[9px] font-black uppercase tracking-widest">Terpakai {((totalSpent / totalLimit) * 100).toFixed(1)}%</span>
            </div>
          </div>
        </Card>

        <Card className="border border-slate-200 shadow-sm rounded-xl bg-white p-6 relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-1.5 bg-amber-50 text-amber-600 rounded-md">
                <PieChart className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Sisa Anggaran</span>
            </div>
            <div className="text-3xl font-black text-slate-900 tracking-tight">{formatIDR(remaining)}</div>
            <div className="flex items-center gap-2 mt-2 text-blue-600">
              <span className="text-[9px] font-black uppercase tracking-widest bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">SIAP BELANJA</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visualization */}
        <Card className="border border-slate-200 shadow-sm rounded-xl bg-white p-8">
          <CardHeader className="p-0 mb-8">
            <CardTitle className="text-sm font-bold text-slate-800 uppercase tracking-tight">Distribusi Realisasi per Aspek</CardTitle>
            <CardDescription className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Laporan transparansi keuangan sediaan farmasi publik.</CardDescription>
          </CardHeader>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fontWeight: 800, fill: '#64748b' }}
                  width={100}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => formatIDR(value)}
                />
                <Bar dataKey="realisasi" radius={[0, 4, 4, 0]} barSize={16}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.percentage > 90 ? '#ef4444' : entry.percentage > 70 ? '#f59e0b' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Detailed List */}
        <Card className="border border-slate-200 shadow-sm rounded-xl bg-white p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Alokasi Anggaran Detil</h3>
              <p className="text-[10px] text-slate-400 font-bold tracking-widest">Kuartal II - TA 2026</p>
            </div>
            <Button variant="outline" size="sm" className="rounded-md gap-2 text-[10px] font-black border-slate-200 uppercase tracking-widest bg-slate-50">
              <RotateCcw className="w-3 h-3" /> Realokasi Dana
            </Button>
          </div>
          
          <div className="space-y-6">
            {budgets.map((b) => (
              <div key={b.id} className="space-y-2">
                <div className="flex justify-between items-end">
                  <div>
                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-tight">{b.aspect}</h4>
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Limit: {formatIDR(b.limit)}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-black ${
                      (b.spent / b.limit) > 0.9 ? "text-red-500" : (b.spent / b.limit) > 0.7 ? "text-amber-500" : "text-blue-600"
                    }`}>
                      {((b.spent / b.limit) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                   <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(b.spent / b.limit) * 100}%` }}
                    className={`h-full rounded-full transition-all duration-1000 ${
                       (b.spent / b.limit) > 0.9 ? "bg-red-500" : (b.spent / b.limit) > 0.7 ? "bg-amber-500" : "bg-blue-600"
                    }`}
                   />
                </div>
                {(b.spent / b.limit) > 0.9 && (
                  <div className="flex items-center gap-1.5 text-[8px] font-black text-red-500 uppercase tracking-widest bg-red-50 px-2 py-0.5 rounded border border-red-100 w-fit">
                    <AlertTriangle className="w-3 h-3" /> Batas Kritis • Re-alokasi Segera
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Compliance Info */}
      <div className="bg-slate-900 rounded-[2rem] p-8 text-white flex flex-col md:flex-row items-center gap-8 shadow-2xl shadow-slate-200 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500 rounded-full opacity-10 -mr-20 -mt-20 blur-3xl animate-pulse" />
        <div className="flex-1 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-100">Kepatuhan Regulasi PMK</span>
          </div>
          <h3 className="text-2xl font-black leading-tight">Pengelolaan Berbasis Transparansi</h3>
          <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xl">
            Sistem pengadaan obat kami mematuhi prinsip efisiensi, efektivitas, dan akuntabilitas. Setiap realisasi anggaran dipantau secara real-time untuk mencegah penyelewengan dan memastikan ketersediaan obat publik yang berkelanjutan.
          </p>
        </div>
        <div className="flex-shrink-0 bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-xl">
          <div className="grid grid-cols-2 gap-4">
             <div className="text-center p-3">
               <div className="text-xl font-black text-teal-400">CDOB</div>
               <div className="text-[8px] font-bold text-slate-500 uppercase tracking-tighter">Verified</div>
             </div>
             <div className="text-center p-3 border-l border-white/10">
               <div className="text-xl font-black text-blue-400">E-Katalog</div>
               <div className="text-[8px] font-bold text-slate-500 uppercase tracking-tighter">Sync Ready</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
