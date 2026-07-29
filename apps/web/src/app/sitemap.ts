import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://knowledgepilot-ai.vercel.app", lastModified: new Date() },
    { url: "https://knowledgepilot-ai.vercel.app/app", lastModified: new Date() },
    { url: "https://knowledgepilot-ai.vercel.app/workspace", lastModified: new Date() },
    { url: "https://knowledgepilot-ai.vercel.app/upload", lastModified: new Date() },
    { url: "https://knowledgepilot-ai.vercel.app/chat", lastModified: new Date() },
    { url: "https://knowledgepilot-ai.vercel.app/ai-tools", lastModified: new Date() }
  ];
}

