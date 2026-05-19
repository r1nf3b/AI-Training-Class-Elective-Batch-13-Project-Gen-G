import React from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  ArrowUpDown, 
  Calendar,
  AlertTriangle,
  History,
  MoreHorizontal,
  ChevronDown,
  ChevronUp,
  Pill,
  Box
} from "lucide-react";
import { Medicine, MEDICINE_TYPES } from "@/src/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format, isBefore, addMonths } from "date-fns";
import { id } from "date-fns/locale";

interface InventoryProps {
  medicines: Medicine[];
}

export default function Inventory({ medicines }: InventoryProps) {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [typeFilter, setTypeFilter] = React.useState<string>("all");
  const [sortConfig, setSortConfig] = React.useState<{ key: keyof Medicine, direction: 'asc' | 'desc' } | null>(null);

  const filteredMedicines = medicines
    .filter(m => 
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (typeFilter === "all" || m.type === typeFilter)
    )
    .sort((a, b) => {
      if (!sortConfig) return 0;
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

  const handleSort = (key: keyof Medicine) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getStockStatus = (stock: number, minStock: number) => {
    if (stock <= 0) return { label: "Habis", color: "destructive" };
    if (stock <= minStock) return { label: "Menipis", color: "warning" };
    return { label: "Tersedia", color: "success" };
  };

  const isExpiringSoon = (date: string) => {
    const expiry = new Date(date);
    const threeMonthsFromNow = addMonths(new Date(), 3);
    return isBefore(expiry, threeMonthsFromNow);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            placeholder="Cari nama sediaan atau kategori..." 
            className="pl-10 rounded-lg border-slate-200 bg-white shadow-sm focus:ring-blue-500 h-10 text-sm font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-3">
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[180px] rounded-lg bg-white border-slate-200 shadow-sm h-10 text-xs font-bold">
              <SelectValue placeholder="Golongan Obat" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-slate-200 shadow-xl">
              <SelectItem value="all" className="text-xs font-bold">Semua Golongan</SelectItem>
              {MEDICINE_TYPES.map(type => (
                <SelectItem key={type} value={type} className="text-xs font-bold">{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button className="rounded-lg bg-slate-900 text-white font-bold px-6 h-10 hover:bg-slate-800 transition-all shadow-md">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Stok
          </Button>
        </div>
      </div>

      <Card className="border border-slate-200 shadow-sm rounded-xl bg-white overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50 border-b border-slate-200">
            <TableRow className="hover:bg-transparent border-slate-200">
              <TableHead className="w-[300px]">
                <button onClick={() => handleSort('name')} className="flex items-center gap-2 font-black text-slate-500 uppercase text-[9px] tracking-widest hover:text-blue-600 transition-colors">
                  Info Sediaan <ArrowUpDown className="w-2.5 h-2.5" />
                </button>
              </TableHead>
              <TableHead>
                <span className="font-black text-slate-500 uppercase text-[9px] tracking-widest">Golongan</span>
              </TableHead>
              <TableHead>
                <button onClick={() => handleSort('stock')} className="flex items-center gap-2 font-black text-slate-500 uppercase text-[9px] tracking-widest hover:text-blue-600 transition-colors">
                  Stok Aktif <ArrowUpDown className="w-2.5 h-2.5" />
                </button>
              </TableHead>
              <TableHead>
                <button onClick={() => handleSort('expiryDate')} className="flex items-center gap-2 font-black text-slate-500 uppercase text-[9px] tracking-widest hover:text-blue-600 transition-colors">
                  Batch / FIFO <ArrowUpDown className="w-2.5 h-2.5" />
                </button>
              </TableHead>
              <TableHead className="text-right font-black text-slate-500 uppercase text-[9px] tracking-widest">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100 italic-rows">
            {filteredMedicines.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-64 text-center">
                  <div className="flex flex-col items-center justify-center text-slate-400 gap-2">
                    <p className="font-medium text-xs">Data sediaan tidak ditemukan</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredMedicines.map((medicine) => {
                const status = getStockStatus(medicine.stock, medicine.minStock);
                const expiringSoon = isExpiringSoon(medicine.expiryDate);
                
                return (
                  <TableRow key={medicine.id} className="group border-slate-100 hover:bg-blue-50/20 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-all duration-200">
                          <Pill className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-black text-slate-800 text-xs">{medicine.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{medicine.category}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-black tracking-widest uppercase border ${
                        medicine.type === "Paten" ? "border-amber-100 bg-amber-50 text-amber-600" : "border-indigo-100 bg-indigo-50 text-indigo-600"
                      }`}>
                        {medicine.type}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col items-start">
                        <div className="flex items-center gap-1.5">
                          <span className="font-black text-slate-900 text-sm">{medicine.stock.toLocaleString()}</span>
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{medicine.unit}</span>
                        </div>
                        <div className={`text-[8px] font-black uppercase tracking-widest mt-0.5 ${
                           status.color === "destructive" ? "text-red-500" : 
                           status.color === "warning" ? "text-amber-600" : 
                           "text-emerald-600"
                        }`}>
                          {status.label}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-md border shadow-sm ${
                        expiringSoon ? "border-red-100 bg-red-50 text-red-600" : "border-slate-100 bg-slate-50 text-slate-600"
                      }`}>
                        <Calendar className="w-3 h-3 shrink-0" />
                        <span className="text-[10px] font-bold font-mono">
                          {format(new Date(medicine.expiryDate), "MM/yyyy")}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="w-8 h-8 rounded-md hover:bg-slate-100">
                        <MoreHorizontal className="w-3 h-3 text-slate-400" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>
      
      <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
        <div className="p-2 bg-blue-50 rounded-lg text-blue-600 shrink-0">
          <History className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-1">Audit Log: Mutasi Sesuai CDOB</h4>
          <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
            Sistem FEFO (First Expired First Out) aktif. Inventori otomatis dikalibrasi berdasarkan prioritas distribusi publik untuk menjamin keamanan sediaan farmasi.
          </p>
        </div>
      </div>
    </div>
  );
}
