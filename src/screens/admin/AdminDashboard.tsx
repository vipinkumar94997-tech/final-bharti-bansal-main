"use client";

import { useEffect, useMemo, useState } from "react";
import { dataClient } from "@/lib/browser-data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Stethoscope,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  HelpCircle,
  CalendarCheck,
  Video,
  ArrowLeftRight,
  Download,
  Upload,
  Lightbulb,
  Loader2,
  TrendingUp,
  Mail,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  ArrowUpRight,
  Activity,
} from "lucide-react";
import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import { format, subDays, startOfDay } from "date-fns";

interface Row {
  created_at: string;
  status?: string;
  preferred_date?: string;
}

const RANGE_DAYS = 30;

const STATUS_COLORS = {
  pending: "hsl(38 92% 55%)",
  confirmed: "hsl(142 71% 45%)",
  cancelled: "hsl(0 84% 60%)",
  new: "hsl(210 90% 55%)",
  contacted: "hsl(142 71% 45%)",
};

const AdminDashboard = () => {
  const { user } = useAuth();
  const [counts, setCounts] = useState({
    treatments: 0,
    blogs: 0,
    gallery: 0,
    testimonials: 0,
    faqs: 0,
    appointments: 0,
    videos: 0,
    beforeAfter: 0,
  });
  const [loading, setLoading] = useState(true);
  const [appts, setAppts] = useState<Row[]>([]);
  const [leads, setLeads] = useState<Row[]>([]);

  useEffect(() => {
    (async () => {
      const since = subDays(new Date(), RANGE_DAYS).toISOString();
      const [t, b, g, te, f, a, v, ba, apptRows, leadRows] = await Promise.all([
        dataClient
          .from("treatments")
          .select("id", { count: "exact", head: true }),
        dataClient.from("blogs").select("id", { count: "exact", head: true }),
        dataClient.from("gallery").select("id", { count: "exact", head: true }),
        dataClient
          .from("testimonials")
          .select("id", { count: "exact", head: true }),
        dataClient.from("faqs").select("id", { count: "exact", head: true }),
        dataClient
          .from("appointments")
          .select("id", { count: "exact", head: true }),
        dataClient
          .from("before_after_videos")
          .select("id", { count: "exact", head: true }),
        dataClient
          .from("before_after")
          .select("id", { count: "exact", head: true }),
        dataClient
          .from("appointments")
          .select("created_at,status,preferred_date")
          .gte("created_at", since),
        dataClient
          .from("contact_leads")
          .select("created_at,status")
          .gte("created_at", since),
      ]);
      setCounts({
        treatments: t.count ?? 0,
        blogs: b.count ?? 0,
        gallery: g.count ?? 0,
        testimonials: te.count ?? 0,
        faqs: f.count ?? 0,
        appointments: a.count ?? 0,
        videos: v.count ?? 0,
        beforeAfter: ba.count ?? 0,
      });
      setAppts((apptRows.data as Row[]) || []);
      setLeads((leadRows.data as Row[]) || []);
      setLoading(false);
    })();
  }, []);

  const timeSeries = useMemo(() => {
    const days: {
      date: string;
      label: string;
      appointments: number;
      leads: number;
    }[] = [];
    for (let i = RANGE_DAYS - 1; i >= 0; i--) {
      const d = startOfDay(subDays(new Date(), i));
      days.push({
        date: format(d, "yyyy-MM-dd"),
        label: format(d, "MMM d"),
        appointments: 0,
        leads: 0,
      });
    }
    const byDate = new Map(days.map((d) => [d.date, d]));
    appts.forEach((a) => {
      const r = byDate.get(format(new Date(a.created_at), "yyyy-MM-dd"));
      if (r) r.appointments++;
    });
    leads.forEach((l) => {
      const r = byDate.get(format(new Date(l.created_at), "yyyy-MM-dd"));
      if (r) r.leads++;
    });
    return days;
  }, [appts, leads]);

  const apptStatus = useMemo(() => {
    const map: Record<string, number> = {
      pending: 0,
      confirmed: 0,
      cancelled: 0,
    };
    appts.forEach((a) => {
      map[a.status || "pending"] = (map[a.status || "pending"] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [appts]);

  const leadStatus = useMemo(() => {
    const map: Record<string, number> = { new: 0, contacted: 0 };
    leads.forEach((l) => {
      map[l.status || "new"] = (map[l.status || "new"] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [leads]);

  const upcoming = useMemo(() => {
    const today = startOfDay(new Date());
    return appts.filter(
      (a) =>
        a.preferred_date &&
        new Date(a.preferred_date) >= today &&
        a.status !== "cancelled",
    ).length;
  }, [appts]);

  const conversionRate =
    leads.length > 0
      ? Math.round(
          ((leadStatus.find((s) => s.name === "contacted")?.value ?? 0) /
            leads.length) *
            100,
        )
      : 0;

  const handleExportBackup = async () => {
    try {
      toast.info("Preparing backup...");
      const tables = [
        "treatments",
        "blogs",
        "gallery",
        "testimonials",
        "faqs",
        "before_after",
        "before_after_videos",
        "site_settings",
        "appointments",
      ] as const;
      const backup: Record<string, unknown[]> = {};
      for (const table of tables) {
        const { data } = await dataClient.from(table).select("*");
        backup[table] = data || [];
      }
      const blob = new Blob([JSON.stringify(backup, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `clinic-backup-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Backup downloaded successfully!");
    } catch {
      toast.error("Failed to create backup.");
    }
  };

  const handleImportBackup = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        if (
          !confirm(
            "This will import data from the backup. Existing data with same IDs will be updated. Continue?",
          )
        )
          return;
        toast.info("Importing backup...");
        const tables = [
          "site_settings",
          "faqs",
          "testimonials",
          "gallery",
          "treatments",
          "blogs",
          "before_after",
          "before_after_videos",
        ] as const;
        let imported = 0;
        const failed: { table: string; error: string }[] = [];
        const skipped: string[] = [];
        for (const table of tables) {
          if (
            data[table] &&
            Array.isArray(data[table]) &&
            data[table].length > 0
          ) {
            const { error } = await dataClient
              .from(table)
              .upsert(data[table], { onConflict: "id" });
            if (error) {
              failed.push({ table, error: error.message });
            } else {
              imported += data[table].length;
            }
          } else {
            skipped.push(table);
          }
        }
        if (failed.length > 0) {
          console.error("Backup import failures:", failed);
          toast.error(
            `Imported ${imported} records. ${failed.length} table(s) failed: ${failed.map((f) => f.table).join(", ")}. See console for details.`,
          );
        } else {
          toast.success(
            `Imported ${imported} records across ${tables.length - skipped.length} table(s)!`,
          );
        }
        window.location.reload();
      } catch {
        toast.error("Invalid backup file format.");
      }
    };
    input.click();
  };

  const kpis = [
    {
      label: "Appointments",
      sub: "last 30 days",
      value: appts.length,
      icon: CalendarCheck,
      gradient: "from-cyan-500 to-teal-500",
      glow: "shadow-[0_10px_30px_-10px_hsl(187_100%_38%/0.45)]",
    },
    {
      label: "Leads",
      sub: "last 30 days",
      value: leads.length,
      icon: Mail,
      gradient: "from-blue-500 to-indigo-500",
      glow: "shadow-[0_10px_30px_-10px_hsl(220_90%_55%/0.45)]",
    },
    {
      label: "Upcoming",
      sub: "confirmed & pending",
      value: upcoming,
      icon: Clock,
      gradient: "from-amber-500 to-orange-500",
      glow: "shadow-[0_10px_30px_-10px_hsl(38_92%_55%/0.5)]",
    },
    {
      label: "Conversion",
      sub: "lead → contacted",
      value: `${conversionRate}%`,
      icon: TrendingUp,
      gradient: "from-emerald-500 to-green-500",
      glow: "shadow-[0_10px_30px_-10px_hsl(142_71%_45%/0.5)]",
    },
  ];

  const apptBreakdown = [
    {
      label: "Pending",
      value: apptStatus.find((s) => s.name === "pending")?.value ?? 0,
      icon: Clock,
      tone: "bg-amber-50 text-amber-600 border-amber-100",
    },
    {
      label: "Confirmed",
      value: apptStatus.find((s) => s.name === "confirmed")?.value ?? 0,
      icon: CheckCircle2,
      tone: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      label: "Cancelled",
      value: apptStatus.find((s) => s.name === "cancelled")?.value ?? 0,
      icon: XCircle,
      tone: "bg-red-50 text-red-600 border-red-100",
    },
  ];

  const cards = [
    {
      title: "Appointments",
      count: counts.appointments,
      icon: CalendarCheck,
      gradient: "from-cyan-500/10 to-teal-500/5",
      iconBg: "bg-gradient-to-br from-cyan-500 to-teal-500",
      link: "/admin/appointments",
    },
    {
      title: "Treatments",
      count: counts.treatments,
      icon: Stethoscope,
      gradient: "from-emerald-500/10 to-green-500/5",
      iconBg: "bg-gradient-to-br from-emerald-500 to-green-500",
      link: "/admin/treatments",
    },
    {
      title: "Blog Posts",
      count: counts.blogs,
      icon: FileText,
      gradient: "from-blue-500/10 to-indigo-500/5",
      iconBg: "bg-gradient-to-br from-blue-500 to-indigo-500",
      link: "/admin/blogs",
    },
    {
      title: "Gallery",
      count: counts.gallery,
      icon: ImageIcon,
      gradient: "from-violet-500/10 to-purple-500/5",
      iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
      link: "/admin/gallery",
    },
    {
      title: "Videos",
      count: counts.videos,
      icon: Video,
      gradient: "from-rose-500/10 to-pink-500/5",
      iconBg: "bg-gradient-to-br from-rose-500 to-pink-500",
      link: "/admin/videos",
    },
    {
      title: "Before & After",
      count: counts.beforeAfter,
      icon: ArrowLeftRight,
      gradient: "from-orange-500/10 to-amber-500/5",
      iconBg: "bg-gradient-to-br from-orange-500 to-amber-500",
      link: "/admin/before-after",
    },
    {
      title: "Testimonials",
      count: counts.testimonials,
      icon: MessageSquare,
      gradient: "from-yellow-500/10 to-amber-500/5",
      iconBg: "bg-gradient-to-br from-yellow-500 to-amber-500",
      link: "/admin/testimonials",
    },
    {
      title: "FAQs",
      count: counts.faqs,
      icon: HelpCircle,
      gradient: "from-indigo-500/10 to-blue-500/5",
      iconBg: "bg-gradient-to-br from-indigo-500 to-blue-500",
      link: "/admin/faqs",
    },
  ];

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  })();

  return (
    <div className="space-y-8">
      {/* Hero header */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary via-cyan-600 to-teal-600 text-white shadow-[0_20px_60px_-20px_hsl(187_100%_38%/0.55)]">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4) 0, transparent 40%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.25) 0, transparent 40%)",
          }}
        />
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -left-10 -bottom-16 w-56 h-56 rounded-full bg-white/10 blur-3xl" />
        <div className="relative p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Admin Console
            </div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight">
              {greeting}
              {user?.email ? `, ${user.email.split("@")[0]}` : ""} 👋
            </h1>
            <p className="text-white/85 mt-2 text-sm sm:text-base flex items-center gap-2">
              <Activity className="w-4 h-4" /> Live overview & analytics — last{" "}
              {RANGE_DAYS} days
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/70 self-center">
              <span className="w-6 h-px bg-white/40" /> Site Backup
            </div>
            <button
              onClick={handleExportBackup}
              className="group relative inline-flex items-center gap-2.5 rounded-xl px-5 py-2.5 text-sm font-semibold text-primary bg-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.35)] ring-2 ring-white/60 hover:ring-white hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.45)] active:translate-y-0 transition-all duration-200"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <Download className="w-4 h-4" />
              </span>
              <span className="flex flex-col items-start leading-tight">
                <span>Export Backup</span>
                <span className="text-[10px] font-normal text-muted-foreground">
                  Download .json
                </span>
              </span>
            </button>
            <button
              onClick={handleImportBackup}
              className="group relative inline-flex items-center gap-2.5 rounded-xl px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-br from-amber-500 to-orange-600 shadow-[0_10px_30px_-8px_hsl(25_95%_50%/0.6)] ring-2 ring-white/40 hover:ring-white/80 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_hsl(25_95%_50%/0.75)] active:translate-y-0 transition-all duration-200"
            >
              <span className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <Upload className="w-4 h-4" />
              </span>
              <span className="flex flex-col items-start leading-tight">
                <span>Import Backup</span>
                <span className="text-[10px] font-normal text-white/85">
                  Restore from file
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-7 h-7 animate-spin text-primary" />
        </div>
      ) : (
        <>
          {/* KPI cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((k, i) => (
              <motion.div
                key={k.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Card
                  className={`relative overflow-hidden border-0 ${k.glow} bg-card`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${k.gradient} opacity-[0.08]`}
                  />
                  <div
                    className={`absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br ${k.gradient} opacity-20 blur-2xl`}
                  />
                  <CardContent className="relative p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                          {k.label}
                        </p>
                        <p className="text-[10px] text-muted-foreground/70 mt-0.5">
                          {k.sub}
                        </p>
                      </div>
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${k.gradient} text-white flex items-center justify-center shadow-lg`}
                      >
                        <k.icon className="w-5 h-5" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold mt-4 tracking-tight">
                      {k.value}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Activity area chart */}
          <Card className="relative overflow-hidden border border-border/60">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-cyan-500 to-blue-500" />
            <CardContent className="p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div>
                  <h3 className="font-heading font-semibold text-base">
                    Activity Trend
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Appointments &amp; leads over the past {RANGE_DAYS} days
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />{" "}
                    Appointments
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />{" "}
                    Leads
                  </span>
                </div>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={timeSeries}
                    margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="grad-appts"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="hsl(var(--primary))"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="100%"
                          stopColor="hsl(var(--primary))"
                          stopOpacity={0}
                        />
                      </linearGradient>
                      <linearGradient
                        id="grad-leads"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="hsl(210 90% 55%)"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="100%"
                          stopColor="hsl(210 90% 55%)"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="hsl(var(--border))"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="label"
                      fontSize={11}
                      tick={{ fill: "hsl(var(--muted-foreground))" }}
                      interval="preserveStartEnd"
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      fontSize={11}
                      tick={{ fill: "hsl(var(--muted-foreground))" }}
                      allowDecimals={false}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: 12,
                        boxShadow: "0 8px 24px hsl(0 0% 0% / 0.08)",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="appointments"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2.5}
                      fill="url(#grad-appts)"
                    />
                    <Area
                      type="monotone"
                      dataKey="leads"
                      stroke="hsl(210 90% 55%)"
                      strokeWidth={2.5}
                      fill="url(#grad-leads)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Pies */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="relative overflow-hidden border border-border/60">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-amber-500 to-red-500" />
              <CardContent className="p-5 sm:p-6">
                <h3 className="font-heading font-semibold text-base mb-1">
                  Appointment Status
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Breakdown for the last {RANGE_DAYS} days
                </p>
                {appts.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-10">
                    No appointments in this period.
                  </p>
                ) : (
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={apptStatus}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={55}
                          outerRadius={85}
                          paddingAngle={4}
                        >
                          {apptStatus.map((s) => (
                            <Cell
                              key={s.name}
                              fill={
                                STATUS_COLORS[
                                  s.name as keyof typeof STATUS_COLORS
                                ] || "hsl(var(--muted))"
                              }
                              stroke="hsl(var(--card))"
                              strokeWidth={3}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            background: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: 12,
                          }}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {apptBreakdown.map((b) => (
                    <div
                      key={b.label}
                      className={`text-center p-3 rounded-xl border ${b.tone}`}
                    >
                      <b.icon className="w-4 h-4 mx-auto" />
                      <p className="text-xl font-bold mt-1">{b.value}</p>
                      <p className="text-[10px] uppercase tracking-wide opacity-80">
                        {b.label}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden border border-border/60">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-emerald-500" />
              <CardContent className="p-5 sm:p-6">
                <h3 className="font-heading font-semibold text-base mb-1">
                  Lead Status
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Contact form leads in the last {RANGE_DAYS} days
                </p>
                {leads.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-10">
                    No leads in this period.
                  </p>
                ) : (
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={leadStatus}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={55}
                          outerRadius={85}
                          paddingAngle={4}
                        >
                          {leadStatus.map((s) => (
                            <Cell
                              key={s.name}
                              fill={
                                STATUS_COLORS[
                                  s.name as keyof typeof STATUS_COLORS
                                ] || "hsl(var(--muted))"
                              }
                              stroke="hsl(var(--card))"
                              strokeWidth={3}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            background: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: 12,
                          }}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="text-center p-3 rounded-xl border bg-blue-50 border-blue-100 text-blue-700">
                    <p className="text-xl font-bold">
                      {leadStatus.find((s) => s.name === "new")?.value ?? 0}
                    </p>
                    <p className="text-[10px] uppercase tracking-wide opacity-80">
                      New
                    </p>
                  </div>
                  <div className="text-center p-3 rounded-xl border bg-emerald-50 border-emerald-100 text-emerald-700">
                    <p className="text-xl font-bold">
                      {leadStatus.find((s) => s.name === "contacted")?.value ??
                        0}
                    </p>
                    <p className="text-[10px] uppercase tracking-wide opacity-80">
                      Contacted
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Content library */}
          <Card className="relative overflow-hidden border border-border/60">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-primary to-teal-500" />
            <CardContent className="p-5 sm:p-6">
              <h3 className="font-heading font-semibold text-base mb-1">
                Content Library
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                Total published items across the site
              </p>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { name: "Blogs", value: counts.blogs },
                      { name: "Treatments", value: counts.treatments },
                      { name: "Testimonials", value: counts.testimonials },
                      { name: "FAQs", value: counts.faqs },
                    ]}
                    margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="grad-bar" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor="hsl(var(--primary))"
                          stopOpacity={1}
                        />
                        <stop
                          offset="100%"
                          stopColor="hsl(187 100% 60%)"
                          stopOpacity={0.7}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="hsl(var(--border))"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      fontSize={12}
                      tick={{ fill: "hsl(var(--muted-foreground))" }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      fontSize={11}
                      tick={{ fill: "hsl(var(--muted-foreground))" }}
                      allowDecimals={false}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: 12,
                      }}
                      cursor={{ fill: "hsl(var(--muted))", opacity: 0.4 }}
                    />
                    <Bar
                      dataKey="value"
                      fill="url(#grad-bar)"
                      radius={[10, 10, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Manage content */}
      <div>
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-xl font-heading font-bold">Manage Content</h2>
            <p className="text-sm text-muted-foreground">
              Jump into any section
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link to={c.link} className="block group">
                <Card className="relative overflow-hidden border border-border/60 hover:border-primary/40 hover:shadow-[0_12px_32px_-12px_hsl(187_100%_38%/0.35)] transition-all duration-300 h-full">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${c.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                  <CardContent className="relative p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-xl ${c.iconBg} text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                      >
                        <c.icon className="w-5 h-5" />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {c.title}
                    </p>
                    <p className="text-3xl font-bold mt-1 tracking-tight">
                      {c.count}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick tips */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/5 via-accent/40 to-transparent p-6">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl" />
        <h3 className="font-heading font-semibold text-lg mb-3 flex items-center gap-2 relative">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-cyan-500 text-white flex items-center justify-center shadow-md">
            <Lightbulb className="w-4 h-4" />
          </span>
          Quick Tips
        </h3>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted-foreground relative">
          <li>
            • <span className="font-medium text-foreground">Blog Images:</span>{" "}
            1200 × 400 px (3:1)
          </li>
          <li>
            •{" "}
            <span className="font-medium text-foreground">Gallery Images:</span>{" "}
            Square (1:1)
          </li>
          <li>
            •{" "}
            <span className="font-medium text-foreground">
              Treatment Images:
            </span>{" "}
            4:3 ratio
          </li>
          <li>
            • <span className="font-medium text-foreground">Videos:</span>{" "}
            YouTube, Facebook &amp; MP4 links
          </li>
          <li>
            • <span className="font-medium text-foreground">Formats:</span> JPG,
            PNG, WEBP — max 5MB
          </li>
          <li>
            • <span className="font-medium text-foreground">Backup:</span>{" "}
            Export regularly for safety
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;
