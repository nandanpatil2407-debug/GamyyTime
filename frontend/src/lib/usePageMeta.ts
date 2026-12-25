import { useEffect } from "react";

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | GamyyTime`;
    const canonicalUrl = `https://gamyytime.vercel.app${window.location.pathname}${window.location.search}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;

    const setMeta = (attribute: "name" | "property", key: string, content: string) => {
      let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = content;
    };
    setMeta("property", "og:title", `${title} | GamyyTime`);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "GamyyTime");
    setMeta("property", "og:image", "https://gamyytime.vercel.app/assets/brand/gamyytime-logo-tagline.png");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", `${title} | GamyyTime`);
    setMeta("name", "twitter:description", description);
  }, [title, description]);
}
