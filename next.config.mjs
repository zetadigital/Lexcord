import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Seasonal email signature swap.
 *
 * Staff Outlook signatures point at fixed URLs such as
 * /signatures/katherine-signature.png. Turning this on rewrites those URLs to
 * /signatures/holiday/<same filename>, so every signature changes at once and
 * nobody has to reinstall anything. Turn it off again after the holiday.
 *
 * The swap applies to mail already sitting in people's inboxes too — mail
 * clients fetch the image each time the message is opened.
 */
const HOLIDAY_SIGNATURES = false;

/**
 * Filenames swapped while HOLIDAY_SIGNATURES is on. Each one needs a twin of
 * the same name in public/signatures/holiday/ — the build fails if it is
 * missing rather than letting a live signature 404.
 */
const HOLIDAY_FILES = [
  "carol-signature.png",
  "chang-signature.png",
  "elijah-conveyancing-signature.png",
  "elijah-immi-signature.png",
  "elijah-signature.png",
  "gloria-signature.png",
  "justin-signature.png",
  "katherine-signature.png",
  "stella-signature.png",
  "taylor-signature.png",
];

function holidayRewrites() {
  if (!HOLIDAY_SIGNATURES) return [];

  const missing = HOLIDAY_FILES.filter(
    (file) => !existsSync(join(process.cwd(), "public/signatures/holiday", file)),
  );
  if (missing.length > 0) {
    throw new Error(
      `HOLIDAY_SIGNATURES is on but public/signatures/holiday/ is missing: ${missing.join(", ")}`,
    );
  }

  return HOLIDAY_FILES.map((file) => ({
    source: `/signatures/${file}`,
    destination: `/signatures/holiday/${file}`,
  }));
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return {
      // Must run before the filesystem check, or the real file wins.
      beforeFiles: holidayRewrites(),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
