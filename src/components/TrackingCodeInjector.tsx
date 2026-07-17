"use client";

import { useEffect } from "react";
import { useSiteSettings } from "@/hooks/use-site-settings";

const TrackingCodeInjector = () => {
  const { settings, loading } = useSiteSettings();

  useEffect(() => {
    if (loading) return;

    // Remove previously injected tracking elements
    document.querySelectorAll("[data-tracking-injected]").forEach(el => el.remove());

    const inject = (id: string, code: string) => {
      if (!code?.trim()) return;
      const container = document.createElement("div");
      container.setAttribute("data-tracking-injected", id);
      container.innerHTML = code;
      // Move script tags to head properly
      const scripts = container.querySelectorAll("script");
      const nonScripts = container.querySelectorAll("noscript, img, link, meta, style");
      
      scripts.forEach(oldScript => {
        const newScript = document.createElement("script");
        Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
        if (oldScript.textContent) newScript.textContent = oldScript.textContent;
        newScript.setAttribute("data-tracking-injected", id);
        document.head.appendChild(newScript);
      });

      // noscript pixel fallbacks go in body
      nonScripts.forEach(el => {
        const clone = el.cloneNode(true) as HTMLElement;
        clone.setAttribute("data-tracking-injected", id);
        document.body.appendChild(clone);
      });
    };

    const injectRaw = (id: string, code: string, target: "head" | "body-start" | "body-end") => {
      if (!code?.trim()) return;
      const container = document.createElement("div");
      container.innerHTML = code;
      const nodes = Array.from(container.childNodes);
      nodes.forEach((node) => {
        let el: Node;
        if (node.nodeName === "SCRIPT") {
          const oldScript = node as HTMLScriptElement;
          const newScript = document.createElement("script");
          Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
          if (oldScript.textContent) newScript.textContent = oldScript.textContent;
          el = newScript;
        } else {
          el = node.cloneNode(true);
        }
        if (el.nodeType === 1) (el as HTMLElement).setAttribute("data-tracking-injected", id);
        if (target === "head") document.head.appendChild(el);
        else if (target === "body-start") document.body.insertBefore(el, document.body.firstChild);
        else document.body.appendChild(el);
      });
    };

    if (settings.google_analytics_code) inject("ga", settings.google_analytics_code);
    if (settings.google_search_console_code) inject("gsc", settings.google_search_console_code);
    if (settings.google_tag_manager_code) inject("gtm", settings.google_tag_manager_code);
    if (settings.facebook_pixel_code) inject("fbpixel", settings.facebook_pixel_code);
    if (settings.custom_code_head) injectRaw("custom-head", settings.custom_code_head, "head");
    if (settings.custom_code_body) injectRaw("custom-body", settings.custom_code_body, "body-start");
    if (settings.custom_code_footer) injectRaw("custom-footer", settings.custom_code_footer, "body-end");

    return () => {
      document.querySelectorAll("[data-tracking-injected]").forEach(el => el.remove());
    };
  }, [settings, loading]);

  return null;
};

export default TrackingCodeInjector;
