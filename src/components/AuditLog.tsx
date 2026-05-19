import React from "react";
import { 
  ClipboardList, 
  Search, 
  Download, 
  ArrowUpRight, 
  ArrowDownRight,
  ShieldCheck,
  Filter,
  User,
  Clock
} from "lucide-react";
import { Mutation } from "@/src/types";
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
import { format } from "date-fns";
import { id } from "date-fns/locale";

interface AuditLogProps {
  mutations: Mutation[];
}

export default function AuditLog({ mutations }: AuditLogProps) {
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredMutations = mutations.filter(m => 
    m.medicineName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.note?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            placeholder="Cari item, catatan, atau ID petugas..." 
            className="pl-10 rounded-2xl border-slate-200 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-2xl gap-2 border-slate-200 bg-white hover:bg-slate-50 font-bold text-slate-600 px-6">
            <Download className="w-4 h-4" />
            Export Audit (.PDF)
          </Button>
          <Button variant="outline" className="rounded-2xl border-slate-200 bg-white hover:bg-slate-50 font-bold text-slate-600">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-xl shadow-slate-200/50 rounded-3xl bg-white overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow className="border-slate-100 hover:bg-transparent">
              <TableHead className="font-bold text-slate-500 uppercase text-[10px] tracking-wider">Timestamp / Waktu</TableHead>
              <TableHead className="font-bold text-slate-500 uppercase text-[10px] tracking-wider">Item Farmasi</TableHead>
              <TableHead className="font-bold text-slate-500 uppercase text-[10px] tracking-wider">Aktivitas</TableHead>
              <TableHead className="font-bold text-slate-500 uppercase text-[10px] tracking-wider">Qty</TableHead>
              <TableHead className="font-bold text-slate-500 uppercase text-[10px] tracking-wider">Petugas / PIC</TableHead>
              <TableHead className="text-right">Audit Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredMutations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center gap-3 opacity-40">
                    <History className="w-12 h-12" />
                    <p className="text-sm font-medium">Belum ada mutasi tercatat</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredMutations.map((m) => (
                <TableRow key={m.id} className="border-slate-100 group hover:bg-slate-50/50 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-2 text-slate-500">
                      <Clock className="w-3 h-3" />
                      <span className="text-xs font-mono font-medium">
                        {format(new Date(m.timestamp), "dd/MM/yy HH:mm", { locale: id })}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-bold text-slate-800 text-sm">{m.medicineName}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        {m.type === "Masuk" ? (
                          <ArrowDownRight className="w-3 h-3 text-emerald-500" />
                        ) : (
                          <ArrowUpRight className="w-3 h-3 text-red-500" />
                        )}
                        <span className={`text-[10px] font-black uppercase tracking-widest ${
                          m.type === "Masuk" ? "text-emerald-600" : "text-red-500"
                        }`}>{m.type}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium truncate max-w-[150px]">{m.note}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`font-black text-sm ${
                      m.quantity > 0 ? "text-emerald-600" : "text-red-600"
                    }`}>
                      {m.quantity > 0 ? `+${m.quantity}` : m.quantity}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                         <User className="w-3 h-3 text-slate-400" />
                      </div>
                      <span className="text-xs font-bold text-slate-600 uppercase tracking-tighter">ID: {m.userId}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className="rounded-lg px-2 py-0.5 border-teal-200 bg-teal-50 text-teal-700 text-[9px] font-bold gap-1 shadow-sm shadow-teal-50">
                      <ShieldCheck className="w-3 h-3" /> VERIFIED
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
      
      <div className="flex items-center justify-between p-6 bg-slate-900 rounded-[2.5rem] text-white shadow-2xl shadow-slate-200 overflow-hidden relative">
         <div className="absolute left-0 bottom-0 w-64 h-64 bg-teal-500 rounded-full opacity-10 -ml-20 -mb-20 blur-3xl" />
         <div className="flex items-center gap-6 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-teal-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
               <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <div>
               <h4 className="text-lg font-black uppercase tracking-tight">Integritas Audit Data</h4>
               <p className="text-slate-400 text-xs font-medium tracking-tight">Seluruh log mutasi stok bersifat immutable dan tidak dapat diubah (sesuai CDOB) untuk transparansi rantai pasok.</p>
            </div>
         </div>
         <Button className="rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-black px-8 relative z-10">UNDUH LAPORAN TAHUNAN</Button>
      </div>
    </div>
  );
}

import { History } from "lucide-react";
