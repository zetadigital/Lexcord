"use client";

import Image from "next/image";
import { useLang } from "@/lib/i18n";
import styles from "./qr.module.css";

type Lang = "en" | "zh" | "zh-tw";

interface Channel {
  key: string;
  /** Channel name per language. */
  name: Record<Lang, string>;
  /** Line under the code — the handle, or how to find us there. */
  note: Record<Lang, string>;
  /**
   * Square QR image in public/images/qr/. Null until the firm supplies it,
   * which renders an obvious placeholder instead.
   */
  image: string | null;
  /** Optional tap-through for channels that have a web link (e.g. wa.me). */
  href?: string;
}

const CHANNELS: Channel[] = [
  {
    key: "wechat",
    name: { en: "WeChat", zh: "微信", "zh-tw": "微信" },
    note: {
      en: "Open WeChat and use Scan",
      zh: "打开微信，使用「扫一扫」",
      "zh-tw": "開啟微信，使用「掃一掃」",
    },
    image: null,
  },
  {
    key: "whatsapp",
    name: { en: "WhatsApp", zh: "WhatsApp", "zh-tw": "WhatsApp" },
    note: {
      en: "Scan with your phone camera",
      zh: "用手机相机扫描",
      "zh-tw": "用手機相機掃描",
    },
    image: null,
  },
  {
    key: "xiaohongshu",
    name: { en: "Xiaohongshu", zh: "小红书", "zh-tw": "小紅書" },
    note: {
      en: "Open Xiaohongshu and use Scan",
      zh: "打开小红书，使用「扫一扫」",
      "zh-tw": "開啟小紅書，使用「掃一掃」",
    },
    image: null,
  },
];

const COPY = {
  en: {
    eyebrow: "Scan to connect",
    heading: "Reach us on your preferred channel",
    body: "Point your phone camera at a code to start a conversation with Lexcord Lawyers.",
    pending: "QR code pending",
    altFor: (name: string) => `${name} QR code for Lexcord Lawyers`,
    orEmail: "Prefer email or a call?",
    contactCta: "Contact us",
  },
  zh: {
    eyebrow: "扫码联系",
    heading: "通过您习惯的方式联系我们",
    body: "用手机相机对准下方二维码，即可与 Lexcord 律师事务所取得联系。",
    pending: "二维码待上传",
    altFor: (name: string) => `Lexcord 律师事务所${name}二维码`,
    orEmail: "更希望通过邮件或电话联系？",
    contactCta: "联系我们",
  },
  "zh-tw": {
    eyebrow: "掃碼聯絡",
    heading: "透過您習慣的方式聯絡我們",
    body: "用手機相機對準下方二維碼，即可與 Lexcord 律師事務所取得聯繫。",
    pending: "二維碼待上傳",
    altFor: (name: string) => `Lexcord 律師事務所${name}二維碼`,
    orEmail: "更希望透過電郵或電話聯絡？",
    contactCta: "聯絡我們",
  },
} as const;

/** Placeholder shown until the real QR image is supplied. */
function QrPending({ label }: { label: string }) {
  return (
    <div className={styles.pending} role="img" aria-label={label}>
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={styles.pendingIcon}>
        <rect x="5" y="5" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="29" y="5" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="5" y="29" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <path
          d="M29 29h5v5h-5zM38 29h5v5h-5zM29 38h5v5h-5zM38 38h5v5h-5z"
          fill="currentColor"
          opacity="0.45"
        />
      </svg>
      <span className={styles.pendingLabel}>{label}</span>
    </div>
  );
}

export function QrContent() {
  const { lang } = useLang();
  const l: Lang = lang === "zh-tw" ? "zh-tw" : lang === "zh" ? "zh" : "en";
  const c = COPY[l];

  return (
    <main>
      <section className={styles.page}>
        <div className="container">
          <div className={styles.head}>
            <span className="eyebrow">{c.eyebrow}</span>
            <h1 className={styles.heading}>{c.heading}</h1>
            <p className={styles.lede}>{c.body}</p>
          </div>

          <ul className={styles.grid}>
            {CHANNELS.map((ch) => {
              const name = ch.name[l];
              const code = ch.image ? (
                <Image
                  src={ch.image}
                  alt={c.altFor(name)}
                  fill
                  sizes="(max-width: 700px) 70vw, 288px"
                  className={styles.codeImg}
                />
              ) : (
                <QrPending label={c.pending} />
              );

              return (
                <li key={ch.key} className={styles.card}>
                  <h2 className={styles.cardName}>{name}</h2>
                  {/* Always white, in both themes: inverted codes fail to scan.
                      The padding on .code is the QR quiet zone; .codeInner is
                      the positioning context so `fill` cannot eat into it. */}
                  <div className={styles.code}>
                    <div className={styles.codeInner}>
                      {ch.href ? (
                        <a className={styles.codeLink} href={ch.href} target="_blank" rel="noopener noreferrer">
                          {code}
                        </a>
                      ) : (
                        code
                      )}
                    </div>
                  </div>
                  <p className={styles.cardNote}>{ch.note[l]}</p>
                </li>
              );
            })}
          </ul>

          <p className={styles.footnote}>
            {c.orEmail}{" "}
            <a className={styles.footnoteLink} href="/contact">
              {c.contactCta}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
