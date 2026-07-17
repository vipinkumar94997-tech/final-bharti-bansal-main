"use client";

import { useEffect, useMemo, useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Download, ShieldAlert, RefreshCw } from "lucide-react";
import { exportToCSV } from "@/lib/admin-utils";
import { toast } from "sonner";

interface AuditRow {
  id: string;
  actor_email: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  details: Record<string, unknown> | null;
  created_at: string;
}

const PAGE_SIZE = 20;

const actionColor = (a: string) => {
  if (a.includes("delete")) return "bg-destructive/10 text-destructive border-destructive/30";
  if (a.includes("create")) return "bg-emerald-500/10 text-emerald-700 border-emerald-500/30";
  if (a.includes("update") || a.includes("status")) return "bg-amber-500/10 text-amber-700 border-amber-500/30";
  return "bg-muted text-foreground border-border";
};

const AdminAuditLog = () => {
  const [rows, setRows] = useState<AuditRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [entityFilter, setEntityFilter] = useState("all");
  const [actionFilter, setActionFilter] = useState("all");
  const [page, setPage] = useState(1);

  const load = async () => {
    setLoading(true);
    const { data, error } = await dataClient
      .from("audit_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) toast.error("Failed to load audit log");
    setRows((data as AuditRow[]) ?? []);
    setLoading(false);
  };


  useEffect(() => { load(); }, []);

  const entities = useMemo(() => Array.from(new Set(rows.map(r => r.entity_type))).sort(), [rows]);
  const actions = useMemo(() => Array.from(new Set(rows.map(r => r.action))).sort(), [rows]);

  const filtered = useMemo(() => {
    return rows.filter(r => {
      if (entityFilter !== "all" && r.entity_type !== entityFilter) return false;
      if (actionFilter !== "all" && r.action !== actionFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${r.actor_email ?? ""} ${r.entity_type} ${r.entity_id ?? ""} ${JSON.stringify(r.details ?? {})}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [rows, search, entityFilter, actionFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleExport = () => {
    exportToCSV(
      filtered.map(r => ({
        when: new Date(r.created_at).toISOString(),
        actor: r.actor_email ?? "",
        action: r.action,
        entity_type: r.entity_type,
        entity_id: r.entity_id ?? "",
        details: JSON.stringify(r.details ?? {}),
      })),
      [
        { key: "when", label: "When" },
        { key: "actor", label: "Actor" },
        { key: "action", label: "Action" },
        { key: "entity_type", label: "Entity Type" },
        { key: "entity_id", label: "Entity ID" },
        { key: "details", label: "Details" },
      ],
      "audit-log"
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-primary" />
          <h1 className="text-2xl font-heading font-semibold">Audit Log</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={load}>
            <RefreshCw className="w-4 h-4 mr-1.5" /> Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={handleExport} disabled={!filtered.length}>
            <Download className="w-4 h-4 mr-1.5" /> Export CSV
          </Button>
        </div>
      </div>

      <Card className="p-4 space-y-4">
        <div className="grid gap-2 sm:grid-cols-3">
          <Input
            placeholder="Search actor, entity, details…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
          <Select value={entityFilter} onValueChange={(v) => { setEntityFilter(v); setPage(1); }}>
            <SelectTrigger><SelectValue placeholder="Entity" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All entities</SelectItem>
              {entities.map(e => <SelectItem key={e} value={e}>{e}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={actionFilter} onValueChange={(v) => { setActionFilter(v); setPage(1); }}>
            <SelectTrigger><SelectValue placeholder="Action" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All actions</SelectItem>
              {actions.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto rounded-md border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="text-left px-3 py-2 font-medium">When</th>
                <th className="text-left px-3 py-2 font-medium">Actor</th>
                <th className="text-left px-3 py-2 font-medium">Action</th>
                <th className="text-left px-3 py-2 font-medium">Entity</th>
                <th className="text-left px-3 py-2 font-medium">Details</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="text-center py-8 text-muted-foreground">Loading…</td></tr>
              ) : paged.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-8 text-muted-foreground">No audit entries yet.</td></tr>
              ) : paged.map(r => (
                <tr key={r.id} className="border-t hover:bg-muted/30">
                  <td className="px-3 py-2 whitespace-nowrap text-muted-foreground">
                    {new Date(r.created_at).toLocaleString()}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">{r.actor_email ?? "—"}</td>
                  <td className="px-3 py-2">
                    <Badge variant="outline" className={actionColor(r.action)}>{r.action}</Badge>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <span className="font-medium">{r.entity_type}</span>
                    {r.entity_id && <span className="text-muted-foreground text-xs ml-1">#{r.entity_id.slice(0, 8)}</span>}
                  </td>
                  <td className="px-3 py-2 max-w-md">
                    <code className="text-xs text-muted-foreground break-all">
                      {r.details ? JSON.stringify(r.details) : "—"}
                    </code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length > PAGE_SIZE && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Page {page} of {totalPages} · {filtered.length} entries
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</Button>
              <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default AdminAuditLog;
