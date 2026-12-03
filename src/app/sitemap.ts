import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/contact";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/productos/pdf-studio", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/productos/manejo-de-personal", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/productos/encuestas-a-medida", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/auditoria", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/servicios/auditoria", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/servicios/estandarizacion", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/servicios/desarrollo", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/privacidad", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terminos", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
