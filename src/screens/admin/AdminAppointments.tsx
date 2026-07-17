"use client";

import { useEffect, useMemo, useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { logAudit } from "@/lib/audit-log";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, MessageCircle, CheckCircle, XCircle, Search, Download, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { exportToCSV } from "@/lib/admin-utils";

const PAGE_SIZE = 10;

interface Appointment {
  id: string;
  name: string;
  whatsapp_no: string;
  preferred_date: string;
  message: string;
  status: string;
  created_at: string;
}

const defaultMessages: Record<string, string> = {
  msg_confirmed: `Dear {name},\n\nYour appointment has been confirmed for {date} at Dr. Bharti Bansal Neuro Clinic.\n\nPlease arrive 10 minutes before your scheduled time.\n\nFor any queries, feel free to contact us.\n\nThank you!\nDr. Bharti Bansal Neuro Clinic`,
  msg_cancelled: `Dear {name},\n\nWe regret to inform you that your appointment scheduled for {date} at Dr. Bharti Bansal Neuro Clinic has been cancelled.\n\nPlease contact us to reschedule at your convenience.\n\nThank you for your understanding.\nDr. Bharti Bansal Neuro Clinic`,
};

const AdminAppointments = () => {
  const [items, setItems] = useState<Appointment[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [page, setPage] = useState(1);
  const [msgTemplates, setMsgTemplates] = useState<Record<string, string>>({});

  const fetchAll = async () => {
    const { data } = await dataClient.from("appointments").select("*").order("created_at", { ascending: false });
    if (data) setItems(data as Appointment[]);
  };

  const fetchTemplates = async () => {
    const { data } = await dataClient
      .from("site_settings")
      .select("key, value")
      .in("key", ["msg_confirmed", "msg_cancelled"]);
    const map: Record<string, string> = { ...defaultMessages };
    if (data) {
      data.forEach((s) => { if (s.value) map[s.key] = s.value; });
    }
    setMsgTemplates(map);
  };

  useEffect(() => { fetchAll(); fetchTemplates(); }, []);

  const buildWhatsAppMessage = (template: string, name: string, date: string) => {
    return template
      .replace(/\{name\}/g, name)
      .replace(/\{date\}/g, new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }));
  };

  const sendWhatsAppMessage = (phone: string, message: string) => {
    const cleanPhone = phone.replace(/\D/g, "");
    const phoneWithCountry = cleanPhone.startsWith("91") ? cleanPhone : `91${cleanPhone}`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneWithCountry}?text=${encoded}`, "_blank");
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await dataClient.from("appointments").update({ status }).eq("id", id);
    if (error) { toast.error(error.message); return; }

    const item = items.find(i => i.id === id);
    logAudit({ action: "status_change", entity_type: "appointment", entity_id: id, details: { status, name: item?.name } });
    if (item && (status === "confirmed" || status === "cancelled")) {
      const templateKey = status === "confirmed" ? "msg_confirmed" : "msg_cancelled";
      const template = msgTemplates[templateKey] || defaultMessages[templateKey];
      const message = buildWhatsAppMessage(template, item.name, item.preferred_date);
      sendWhatsAppMessage(item.whatsapp_no, message);
      toast.success(`Status updated to ${status}! WhatsApp message opened.`);
    } else {
      toast.success("Status updated!");
    }
    fetchAll();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this appointment?")) return;
    const target = items.find(i => i.id === id);
    const { error } = await dataClient.from("appointments").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Deleted!"); fetchAll();
    logAudit({ action: "delete", entity_type: "appointment", entity_id: id, details: { name: target?.name } });
  };

  const getStatusBadge = (status: string) => {
    if (status === "confirmed") return <Badge className="bg-green-600 text-white"><CheckCircle className="w-3 h-3 mr-1" />Confirmed</Badge>;
    if (status === "cancelled") return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />Cancelled</Badge>;
    return <Badge variant="secondary">Pending</Badge>;
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      if (statusFilter !== "all" && i.status !== statusFilter) return false;
      if (!q) return true;
      return (
        i.name?.toLowerCase().includes(q) ||
        i.whatsapp_no?.toLowerCase().includes(q) ||
        i.message?.toLowerCase().includes(q)
      );
    });
  }, [items, query, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  useEffect(() => { setPage(1); }, [query, statusFilter]);

  const handleExport = () => {
    if (filtered.length === 0) { toast.error("Nothing to export"); return; }
    exportToCSV(
      filtered.map((i) => ({
        ...i,
        preferred_date: new Date(i.preferred_date).toLocaleDateString("en-IN"),
        created_at: new Date(i.created_at).toLocaleString("en-IN"),
      })),
      [
        { key: "name", label: "Name" },
        { key: "whatsapp_no", label: "WhatsApp" },
        { key: "preferred_date", label: "Preferred Date" },
        { key: "message", label: "Message" },
        { key: "status", label: "Status" },
        { key: "created_at", label: "Booked On" },
      ],
      "appointments"
    );
    toast.success("CSV exported");
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-3xl font-heading font-bold">Appointments</h1>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm">{filtered.length} of {items.length}</Badge>
          <Button size="sm" variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-1" /> Export CSV
          </Button>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        💡 When you change status to <strong>Confirmed</strong> or <strong>Cancelled</strong>, a WhatsApp message will automatically open for the patient. You can customize these messages in <strong>Site Settings → Message Templates</strong>.
      </p>

      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search name, phone, message…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-44"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>WhatsApp</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Booked On</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageRows.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>
                  <a href={`https://wa.me/${item.whatsapp_no.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                    {item.whatsapp_no}
                  </a>
                </TableCell>
                <TableCell>{new Date(item.preferred_date).toLocaleDateString("en-IN")}</TableCell>
                <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">{item.message || "-"}</TableCell>
                <TableCell>
                  <div className="space-y-1">
                    {getStatusBadge(item.status)}
                    <Select value={item.status} onValueChange={(v) => updateStatus(item.id, v)}>
                      <SelectTrigger className="w-28 h-7 text-xs mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{new Date(item.created_at).toLocaleDateString()}</TableCell>
                <TableCell className="text-right space-x-1">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    title="Send WhatsApp Message"
                    onClick={() => {
                      const templateKey = item.status === "cancelled" ? "msg_cancelled" : "msg_confirmed";
                      const template = msgTemplates[templateKey] || defaultMessages[templateKey];
                      const message = buildWhatsAppMessage(template, item.name, item.preferred_date);
                      sendWhatsAppMessage(item.whatsapp_no, message);
                    }}
                  >
                    <MessageCircle className="w-3 h-3" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">No appointments match your filters</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-muted-foreground">Page {currentPage} of {totalPages}</span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="outline" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAppointments;
