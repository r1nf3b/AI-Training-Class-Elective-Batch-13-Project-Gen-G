import React from "react";
import { 
  ShoppingCart, 
  ExternalLink, 
  FileText, 
  Bot, 
  Sparkles,
  TrendingUp,
  PackageCheck,
  Globe,
  Loader2,
  ChevronRight,
  AlertTriangle
} from "lucide-react";
import { Procurement, Medicine, PROCUREMENT_METHODS } from "@/src/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getForecasting } from "@/src/hooks";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ProcurementProps {
  procurements: Procurement[];
  medicines: Medicine[];
}

export default function ProcurementView({ procurements, medicines }: ProcurementProps) {
  const [selectedItemForForecast, setSelectedItemForForecast] = React.useState<string | null>(null);
  const [isForecasting, setIsForecasting] = React.useState(false);
  const [forecastResult, setForecastResult] = React.useState<any | null>(null);

  const handleForecast = async (medicine: Medicine) => {
    setIsForecasting(true);
    setSelectedItemForForecast(medicine.id);
    try {
      // Mock history usage for last 3 months
      const history = [
        { month: "Jan", usage: Math.floor(medicine.stock * 1.5) },
        { month: "Feb", usage: Math.floor(medicine.stock * 2) },
        { month: "Mar", usage: Math.floor(medicine.stock * 1.8) }
      ];
      const result = await getForecasting(medicine.name, history);
      setForecastResult(result);
    } catch (e) {
      toast.error("Gagal melakukan analisis AI");
    } finally {
      setIsForecasting(false);
    }
  };

  const formatIDR = (value: number) => 
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Draft": return "bg-slate-100 text-slate-600 border-slate-200";
      case "Diajukan": return "bg-blue-50 text-blue-600 border-blue-200";
      case "Selesai": return "bg-emerald-50 text-emerald-600 border-emerald-200";
      default: return "bg-slate-100";
    }
  };

  return (
    <div className="space-y-8">
      {/* AI Suggestion Banner */}
      <Card className="border border-slate-200 shadow-sm rounded-xl bg-indigo-950 p-1 overflow-hidden group">
        <div className="bg-indigo-950/20 backdrop-blur-3xl p-8 h-full rounded-lg relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-indigo-500 rounded-full blur-[120px] opacity-20 transition-transform duration-1000 group-hover:scale-125" />
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative z-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/5 rounded-md w-fit">
                <Bot className="w-3 h-3 text-indigo-300" />
                <span className="text-[10px] font-black text-indigo-100 uppercase tracking-widest leading-none">Forecasting Luna AI</span>
              </div>
              <h3 className="text-3xl font-black text-white leading-tight">Optimasi Belanja Sediaan<br/>Triwulan Berikutnya</h3>
              <p className="text-indigo-200/60 text-xs font-medium tracking-tight max-w-xl leading-relaxed">
                Analisa otomatis sediaan <i>fast-moving</i> untuk mengamankan stok sesuai regulasi CDOB dan meminimalisir penumpukan obat kadaluwarsa di gudang farmasi.
              </p>
            </div>
            
            <div className="flex flex-col items-center gap-4 w-full md:w-auto">
              <Select defaultValue="fast-moving">
                <SelectTrigger className="w-full md:w-[240px] bg-white/5 border-white/10 text-white rounded-md h-10 focus:ring-indigo-500 text-xs font-bold uppercase tracking-wider">
                  <SelectValue placeholder="Pilih Item Analisa" />
                </SelectTrigger>
                <SelectContent className="rounded-lg border-slate-200 shadow-2xl">
                  <SelectItem value="fast-moving" className="text-xs font-bold">Item Prioritas (Konsumsi Tinggi)</SelectItem>
                  {medicines.map(m => (
                    <SelectItem key={m.id} value={m.id} className="text-xs font-bold">{m.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={() => handleForecast(medicines[0])} disabled={isForecasting} className="w-full md:w-auto rounded-md bg-amber-400 text-indigo-950 hover:bg-amber-300 h-10 px-8 font-black shadow-lg shadow-amber-950/20 group transition-all duration-300 uppercase tracking-widest text-[10px] border-none">
                {isForecasting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2 text-indigo-900 group-hover:rotate-12 transition-transform" />}
                Mulai Analisis
              </Button>
            </div>
          </div>

          {forecastResult && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              className="mt-8 pt-8 border-t border-white/10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <span className="text-[10px] font-black text-indigo-300 uppercase tracking-widest">Rekomendasi Luna:</span>
                  <div className="text-lg font-black text-white leading-tight">{forecastResult.recommendation}</div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10 text-indigo-100/70 text-[11px] leading-relaxed italic font-medium">
                    {forecastResult.reasoning}
                  </div>
                </div>
                <div className="space-y-3">
                  <span className="text-[10px] font-black text-amber-300 uppercase tracking-widest">Analisis Resiko Stok:</span>
                  <div className="p-4 bg-amber-500/10 rounded-lg border border-amber-500/20 flex items-start gap-3">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                    <p className="text-[11px] text-amber-50/90 leading-relaxed font-medium">{forecastResult.risk}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Method Picker & New Procurement */}
        <div className="space-y-6">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest px-2">Pilih Metode Pengadaan</h3>
          <div className="grid grid-cols-1 gap-3">
            {PROCUREMENT_METHODS.map(method => (
              <Button 
                key={method} 
                variant="outline" 
                className="h-14 justify-start px-5 rounded-lg border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 group transition-all duration-200 bg-white shadow-sm"
              >
                <div className="w-8 h-8 rounded-md bg-slate-50 group-hover:bg-blue-600 flex items-center justify-center transition-colors">
                  <ShoppingCart className="w-3.5 h-3.5 text-slate-400 group-hover:text-white" />
                </div>
                <span className="ml-4 font-bold text-slate-700 text-xs tracking-tight">{method}</span>
                <ChevronRight className="w-3.5 h-3.5 ml-auto text-slate-300 group-hover:text-blue-500" />
              </Button>
            ))}
          </div>

          <div className="bg-blue-600 rounded-xl p-6 text-white overflow-hidden relative shadow-lg shadow-blue-100 border border-blue-500">
             <div className="absolute right-0 top-0 p-8 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl opacity-40" />
             <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Globe className="w-4 h-4 text-blue-100" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-blue-50">E-Katalog LKPP</span>
                </div>
                <h4 className="font-black text-sm uppercase tracking-tight leading-tight">Digital Integration Ready</h4>
                <p className="text-blue-50/80 text-[10px] font-medium leading-relaxed">
                  Terhubung langsung dengan portal LKPP untuk transparansi harga dan efisiensi birokrasi pengadaan sediaan publik.
                </p>
                <Button variant="secondary" className="w-full bg-white text-blue-700 font-bold rounded-md hover:bg-blue-50 text-[10px] uppercase tracking-widest h-9 shadow-sm border-none">
                  Kunjungi Katalog <ExternalLink className="w-3 h-3 ml-2" />
                </Button>
             </div>
          </div>
        </div>

        {/* History / Realization */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Riwayat Realisasi</h3>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total {procurements.length} Record</span>
          </div>
          
          <Card className="border border-slate-200 shadow-sm rounded-xl overflow-hidden bg-white">
            <Table>
              <TableHeader className="bg-slate-50 border-b border-slate-200">
                <TableRow className="border-slate-200 hover:bg-transparent">
                  <TableHead className="font-black text-slate-500 uppercase text-[9px] tracking-widest">Ref / Metode</TableHead>
                  <TableHead className="font-black text-slate-500 uppercase text-[9px] tracking-widest">Status</TableHead>
                  <TableHead className="font-black text-slate-500 uppercase text-[9px] tracking-widest">Distribusi</TableHead>
                  <TableHead className="font-black text-slate-500 uppercase text-[9px] tracking-widest">Capaian Biaya</TableHead>
                  <TableHead className="text-right font-black text-slate-500 uppercase text-[9px] tracking-widest">Rincian</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {procurements.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-48 text-center text-slate-400 italic">
                      <p className="text-[10px]">Belum ada riwayat pengadaan bulan ini.</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  procurements.map(p => (
                    <TableRow key={p.id} className="border-slate-100 group transition-colors hover:bg-blue-50/10">
                      <TableCell>
                        <div className="flex flex-col">
                          <p className="font-black text-slate-800 text-xs">#{p.id.slice(0, 6).toUpperCase()}</p>
                          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{p.method}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border ${getStatusColor(p.status)}`}>
                          {p.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <PackageCheck className="w-3 h-3 text-slate-300 shrink-0" />
                          <span className="text-[10px] font-bold text-slate-600">{p.items?.length || 0} Item</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-black text-slate-800 text-xs tracking-tight">{formatIDR(p.totalCost)}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="w-8 h-8 rounded-md text-slate-400 hover:text-blue-600 hover:bg-blue-50">
                          <FileText className="w-3.5 h-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    </div>
  );
}
