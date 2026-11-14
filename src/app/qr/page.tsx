import type { Metadata } from "next";
import { QrContent } from "./qr-content";

export const metadata: Metadata = {
  title: "Scan to connect",
  description:
    "Scan to reach Lexcord Lawyers on WeChat, WhatsApp or Xiaohongshu.",
  alternates: { canonical: "https://lexcord.com.au/qr" },
  // Utility page meant to be opened from a link or typed in, not found via search.
  robots: { index: false, follow: true },
};

export default function QrPage() {
  return <QrContent />;
}
