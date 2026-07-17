export type VideoKind = "before" | "after";
export type SupportedVideoType = "youtube" | "facebook" | "mp4" | "invalid";

interface VideoLike {
  id?: string;
  video_url?: string | null;
  video_type?: string | null;
}

const addProtocolWhenMissing = (value: string) => {
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^(www\.)?(youtube\.com|youtu\.be|facebook\.com|fb\.watch)\b/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
};

const cleanId = (value: string | null | undefined) => {
  const id = (value || "").trim().split(/[?&#/]/)[0];
  return /^[A-Za-z0-9_-]{6,}$/.test(id) ? id : "";
};

export const detectVideoType = (url: string): SupportedVideoType => {
  if (!url || typeof url !== "string") return "invalid";
  const value = addProtocolWhenMissing(url);

  try {
    const parsed = new URL(value);
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();

    if (host === "youtube.com" || host === "youtu.be" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      return getYoutubeId(value) ? "youtube" : "invalid";
    }

    if (host === "facebook.com" || host === "fb.watch" || host.endsWith(".facebook.com")) {
      return "facebook";
    }

    if (/\.(mp4|webm|mov|m4v)($|\?)/i.test(parsed.pathname + parsed.search)) {
      return "mp4";
    }
  } catch {
    if (/youtu\.?be/i.test(value)) return getYoutubeId(value) ? "youtube" : "invalid";
    if (/facebook\.com|fb\.watch/i.test(value)) return "facebook";
    if (/\.(mp4|webm|mov|m4v)($|\?)/i.test(value)) return "mp4";
  }

  return "invalid";
};

export const getYoutubeId = (url: string) => {
  const value = addProtocolWhenMissing(url);

  try {
    const parsed = new URL(value);
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
    const parts = parsed.pathname.split("/").filter(Boolean);

    if (host === "youtu.be") return cleanId(parts[0]);
    if (parsed.searchParams.get("v")) return cleanId(parsed.searchParams.get("v"));
    if (["shorts", "embed", "live", "v"].includes(parts[0])) return cleanId(parts[1]);
  } catch {
    const fallback =
      value.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/|v\/))([A-Za-z0-9_-]{6,})/i)?.[1] || "";
    return cleanId(fallback);
  }

  return "";
};

export const getYoutubeEmbedUrl = (url: string) => {
  const id = getYoutubeId(url);
  return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1` : "";
};

export const normalizeFacebookVideoUrl = (url: string) => {
  const value = addProtocolWhenMissing(url);

  try {
    const parsed = new URL(value);
    const shareUrl = parsed.searchParams.get("share_url");
    if (shareUrl && /facebook\.com|fb\.watch/i.test(shareUrl)) {
      return normalizeFacebookVideoUrl(decodeURIComponent(shareUrl));
    }

    const host = parsed.hostname.replace(/^(m|web)\./i, "www.");
    parsed.hostname = host === "facebook.com" ? "www.facebook.com" : host;

    const path = parsed.pathname;
    const reelId = path.match(/\/(?:reel|reels)\/([^/?#]+)/i)?.[1];
    if (reelId) return `https://www.facebook.com/reel/${reelId}/`;

    const watchId = parsed.searchParams.get("v");
    if (watchId) return `https://www.facebook.com/watch/?v=${watchId}`;

    const pageVideo = path.match(/^\/([^/]+)\/videos\/(?:[^/]+\/)?(\d+)/i);
    if (pageVideo) return `https://www.facebook.com/${pageVideo[1]}/videos/${pageVideo[2]}/`;

    const videoId = path.match(/\/videos\/(\d+)/i)?.[1] || path.match(/\/watch\/(\d+)/i)?.[1];
    if (videoId) return `https://www.facebook.com/watch/?v=${videoId}`;

    parsed.search = "";
    parsed.hash = "";
    return parsed.toString();
  } catch {
    return value;
  }
};

export const buildFacebookEmbedUrl = (url: string) => {
  const params = new URLSearchParams({
    href: normalizeFacebookVideoUrl(url),
    show_text: "false",
    autoplay: "false",
    width: "560",
    height: "996",
    allowfullscreen: "true",
  });

  return `https://www.facebook.com/plugins/video.php?${params.toString()}`;
};

export const normalizeVideoKind = (kind?: string | null): VideoKind => {
  return kind === "after" ? "after" : "before";
};

export const getCanonicalVideoKey = (video: VideoLike) => {
  const url = (video.video_url || "").trim();
  const detected = detectVideoType(url);
  const type = detected === "invalid" ? (video.video_type || "invalid").toLowerCase() : detected;

  if (type === "youtube") {
    const id = getYoutubeId(url);
    return id ? `youtube:${id}` : `youtube:${url.toLowerCase()}`;
  }

  if (type === "facebook") {
    return `facebook:${normalizeFacebookVideoUrl(url).replace(/\/$/, "").toLowerCase()}`;
  }

  return `${type}:${url.toLowerCase()}`;
};

export const uniqueVideosBySource = <T extends VideoLike>(videos: T[]) => {
  const seen = new Set<string>();
  return videos.filter((video) => {
    const key = getCanonicalVideoKey(video);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};