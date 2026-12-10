import type { Metadata } from "next";
import { profile } from "@/data/profile";

export function absoluteUrl(path: string) { return new URL(path, profile.siteUrl).toString(); }
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const home = path === "/";
  const socialDescription = home ? "Explore professional React experience, enterprise software, independent full-stack projects and the engineering behind EkaVio." : description;
  const socialTitle = home ? `${profile.name} | ${profile.role}` : `${title} | ${profile.name}`;
  const image = { url: absoluteUrl("/images/brand/social-preview.png?v=20261209"), width: 1200, height: 630, type: "image/png", alt: "Muhammed Afsal TP — Frontend and Full Stack Developer with professional React experience." };
  return {
    // The root layout template only applies to child segments, not the home page.
    title: path === "/" ? { absolute: socialTitle } : title, description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { type: "website", locale: "en_IN", siteName: "afsify — Muhammed Afsal TP", url: absoluteUrl(path), title: socialTitle, description: socialDescription, images: [image] },
    twitter: { card: "summary_large_image", title: socialTitle, description: socialDescription, images: [image] },
  };
}
