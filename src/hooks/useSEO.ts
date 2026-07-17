"use client";

import { useEffect } from "react";

const SITE_URL = "https://drbhartibansal1.lovable.app";

interface SEOOptions {
  title: string;
  description: string;
  path: string;            // e.g. "/about" or "/blogs/some-slug"
  image?: string;
  type?: "website" | "article";
  keywords?: string;
  jsonLd?: object | object[] | null;
  jsonLdId?: string;       // id for the script tag so we can replace/remove
}

const setMeta = (selector: string, attrName: "name" | "property", attrValue: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setLink = (rel: string, href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

export function useSEO({ title, description, path, image, type = "website", keywords, jsonLd, jsonLdId }: SEOOptions) {
  const serializedJsonLd = JSON.stringify(jsonLd);

  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    document.title = title;

    setMeta('meta[name="description"]', "name", "description", description);
    if (keywords) setMeta('meta[name="keywords"]', "name", "keywords", keywords);

    setLink("canonical", url);

    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[property="og:type"]', "property", "og:type", type);
    if (image) setMeta('meta[property="og:image"]', "property", "og:image", image);

    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    if (image) setMeta('meta[name="twitter:image"]', "name", "twitter:image", image);

    let scriptEl: HTMLScriptElement | null = null;
    if (serializedJsonLd && jsonLdId) {
      scriptEl = document.getElementById(jsonLdId) as HTMLScriptElement | null;
      if (!scriptEl) {
        scriptEl = document.createElement("script");
        scriptEl.type = "application/ld+json";
        scriptEl.id = jsonLdId;
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = serializedJsonLd;
    }

    return () => {
      if (jsonLdId) {
        const el = document.getElementById(jsonLdId);
        if (el) el.remove();
      }
    };
  }, [title, description, path, image, type, keywords, serializedJsonLd, jsonLdId]);
}
