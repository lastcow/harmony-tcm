import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/dm-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atlas Integrative Clinic | Acupuncture & Chinese Medicine in Frostburg, MD",
  description: "Explore acupuncture, Tui Na, herbal medicine and integrative therapies with Dr. Karen Lau in Frostburg, Maryland.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="antialiased">{children}</body></html>;
}
