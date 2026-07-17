"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { memo, useEffect, useMemo, useState } from "react";
import { Play } from "lucide-react";
import {
  buildFacebookEmbedUrl,
  detectVideoType,
  getYoutubeEmbedUrl,
  getYoutubeId,
  normalizeVideoKind,
  type VideoKind,
} from "@/lib/video-utils";

export type { VideoKind };

export interface VideoCardData {
  id: string;
  video_url: string;
  video_type?: string;
  kind?: VideoKind | string;
  label?: string;
  /** When true, the uploaded media already contains a Before/After label — suppress our header. */
  media_has_label?: boolean;
}

/**
 * Theme tokens for the two card kinds.
 * "before" uses a cyan/teal palette, "after" uses an orange palette,
 * matching the reference design (gaming-style sci-fi HUD frame).
 */
const THEME = {
  before: {
    border: "border-[#14B8C4]",
    bannerBg:
      "bg-[linear-gradient(180deg,#1FA5B3_0%,#0E7A88_55%,#0A5C68_100%)]",
    bannerLine: "bg-[#7EF0FF]",
    glow: "shadow-[0_0_18px_rgba(20,184,196,0.35)]",
    hex: "#14B8C4",
    body: "bg-[radial-gradient(ellipse_at_center,#071018_0%,#03080D_100%)]",
    progress: "bg-[#14B8C4]",
  },
  after: {
    border: "border-[#FF6A1A]",
    bannerBg:
      "bg-[linear-gradient(180deg,#FF6A1A_0%,#D14509_55%,#9C3306_100%)]",
    bannerLine: "bg-[#FFD199]",
    glow: "shadow-[0_0_18px_rgba(255,106,26,0.35)]",
    hex: "#FF6A1A",
    body: "bg-[radial-gradient(ellipse_at_center,#0F0805_0%,#080403_100%)]",
    progress: "bg-[#FF6A1A]",
  },
} as const;

/** Decorative hexagon pattern rendered on the left side of the card body. */
const HexPattern = ({ color }: { color: string }) => (
  <svg
    aria-hidden
    className="pointer-events-none absolute inset-y-0 left-0 h-full w-[45%] opacity-[0.18]"
    viewBox="0 0 200 400"
    preserveAspectRatio="xMinYMid slice"
    fill="none"
  >
    <defs>
      <pattern id={`hex-${color}`} width="28" height="32" patternUnits="userSpaceOnUse">
        <path
          d="M14 1l12 7v16l-12 7-12-7V8z"
          stroke={color}
          strokeWidth="0.7"
          fill="none"
        />
      </pattern>
    </defs>
    <rect width="200" height="400" fill={`url(#hex-${color})`} />
  </svg>
);

/** Angled banner header with "BEFORE" / "AFTER" title and chevron accents. */
const KindBanner = ({ kind }: { kind: VideoKind }) => {
  const t = THEME[kind];
  return (
    <div className={`relative ${t.bannerBg}`}>
      <div className="flex items-center justify-center gap-3 py-2.5 sm:py-3">
        <span className="text-white/70 text-sm font-black tracking-tight">— //</span>
        <span
          className="text-white text-xl sm:text-2xl font-black italic tracking-wider drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
          style={{ fontStyle: "italic", transform: "skewX(-8deg)" }}
        >
          {kind === "before" ? "BEFORE" : "AFTER"}
        </span>
        <span className="text-white/70 text-sm font-black tracking-tight">\\ —</span>
      </div>
      {/* bright underline glow */}
      <div className={`absolute inset-x-6 bottom-0 h-[2px] ${t.bannerLine} ${t.glow}`} />
    </div>
  );
};

const Unavailable = () => (
  <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
    <p className="text-sm text-white/60">Video is currently unavailable.</p>
  </div>
);

/**
 * Auto-derived thumbnail. YouTube uses hqdefault, MP4 uses the first frame
 * via the #t=0.1 media fragment. Facebook has no public thumbnail API — we
 * fall back to the themed body background + play button.
 */
const getThumbnail = (type: string, url: string): string => {
  if (type === "youtube") {
    const id = getYoutubeId(url);
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "";
  }
  if (type === "mp4") return `${url}#t=0.1`;
  return "";
};

const VideoCardInner = ({ data }: { data: VideoCardData }) => {
  const url = (data.video_url || "").trim();
  const stored = (data.video_type || "").toLowerCase();
  const kind = normalizeVideoKind(data.kind);
  const theme = THEME[kind];
  const type = useMemo(() => {
    const detected = detectVideoType(url);
    if (detected !== "invalid") return detected;
    if (stored === "youtube" || stored === "facebook" || stored === "mp4") return stored;
    return "invalid";
  }, [url, stored]);

  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const title = data.label || `Patient recovery ${kind} — Dr. Bharti Bansal`;

  useEffect(() => {
    setPlaying(false);
    setFailed(false);
  }, [type, url]);

  const thumbnail = getThumbnail(type, url);

  let media: React.ReactNode;
  if (!url || type === "invalid" || failed) {
    media = <Unavailable />;
  } else if (!playing) {
    media = (
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={`Play ${kind} video`}
        className="group/play absolute inset-0 flex items-center justify-center overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        {type === "mp4" && thumbnail ? (
          <video
            src={thumbnail}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            playsInline
            preload="metadata"
          />
        ) : thumbnail ? (
          <OptimizedImage
            src={thumbnail}
            alt={title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />
        <span className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/95 text-black shadow-[0_10px_30px_-6px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover/play:scale-110">
          <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-current ml-0.5" />
        </span>
      </button>
    );
  } else if (type === "facebook") {
    media = (
      <iframe
        src={buildFacebookEmbedUrl(url) + "&autoplay=true"}
        className="absolute inset-0 h-full w-full border-0 bg-black"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        title={title}
        scrolling="no"
        frameBorder="0"
        referrerPolicy="strict-origin-when-cross-origin"
        onError={() => setFailed(true)}
      />
    );
  } else if (type === "youtube") {
    const embedUrl = getYoutubeEmbedUrl(url);
    media = embedUrl ? (
      <iframe
        src={`${embedUrl}&autoplay=1`}
        className="absolute inset-0 h-full w-full border-0 bg-black"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
        title={title}
        referrerPolicy="strict-origin-when-cross-origin"
      />
    ) : (
      <Unavailable />
    );
  } else {
    media = (
      <video
        src={url}
        className="absolute inset-0 h-full w-full object-cover bg-black"
        controls
        autoPlay
        playsInline
        preload="metadata"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-[22px] border-2 ${theme.border} ${theme.body} ${theme.glow} transition-transform duration-300 hover:-translate-y-1`}
    >
      {!data.media_has_label && <KindBanner kind={kind} />}
      <div className="relative aspect-[9/16] overflow-hidden">
        <HexPattern color={theme.hex} />
        {media}
      </div>
    </div>
  );
};

export const VideoCard = memo(VideoCardInner);
export default VideoCard;
