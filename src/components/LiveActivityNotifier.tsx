"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { CheckCircle2, Calendar, Star } from "lucide-react";

const names = [
  "राजेश", "प्रिया", "अमित", "सुनीता", "विकास", "नेहा", "मनीष", "अंजलि",
  "रोहित", "पूजा", "संजय", "कविता", "अरुण", "मीरा", "दीपक", "रितु",
];

const areas = ["Sanjay Place", "Kamla Nagar", "Dayalbagh", "Tajganj", "Sikandra", "Khandari", "Shahganj", "MG Road", "Mathura", "Aligarh"];

type Variant = {
  bg: string; border: string; iconColor: string; type: "success" | "info" | "warning";
};

const variants: Variant[] = [
  { bg: "hsl(142 70% 96%)", border: "hsl(142 60% 75%)", iconColor: "hsl(142 70% 35%)", type: "success" },
  { bg: "hsl(200 90% 96%)", border: "hsl(200 80% 75%)", iconColor: "hsl(200 85% 40%)", type: "info" },
  { bg: "hsl(35 95% 95%)",  border: "hsl(35 90% 70%)",  iconColor: "hsl(28 90% 45%)",  type: "warning" },
];

const activities = [
  (n: string, a: string) => ({
    title: <span><strong className="font-bold">{n}</strong> ने appointment book किया</span>,
    desc: `${a} • अभी कुछ देर पहले`,
    Icon: Calendar,
  }),
  (n: string, a: string) => ({
    title: <span><strong className="font-bold">{n}</strong> ने 5⭐ review दिया</span>,
    desc: `"बहुत अच्छा treatment मिला" — ${a}`,
    Icon: Star,
  }),
  (n: string, a: string) => ({
    title: <span><strong className="font-bold">{n}</strong> का consultation पूरा हुआ</span>,
    desc: `${a} • सफल treatment`,
    Icon: CheckCircle2,
  }),
];

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

const showOne = () => {
  const name = pick(names);
  const area = pick(areas);
  const activity = pick(activities)(name, area);
  const v = pick(variants);

  toast.custom(
    (id) => (
      <div
        onClick={() => toast.dismiss(id)}
        className="flex items-start gap-2.5 p-2.5 rounded-2xl shadow-lg border-2 cursor-pointer min-w-[240px] max-w-[290px]"
        style={{ background: v.bg, borderColor: v.border }}
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
          style={{ background: "white", border: `2px solid ${v.border}` }}
        >
          <activity.Icon style={{ color: v.iconColor, width: 16, height: 16 }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-foreground leading-snug">{activity.title}</p>
          <p className="text-[11px] text-foreground/70 mt-0.5 font-medium leading-tight">{activity.desc}</p>
        </div>
      </div>
    ),
    {
      duration: 5500,
      position: "bottom-left",
      unstyled: true,
      classNames: { toast: "!bg-transparent !border-0 !shadow-none !p-0" },
    }
  );
};

const LiveActivityNotifier = () => {
  useEffect(() => {
    const first = setTimeout(showOne, 8000);
    const interval = setInterval(showOne, 22000);
    return () => { clearTimeout(first); clearInterval(interval); };
  }, []);
  return null;
};

export default LiveActivityNotifier;
