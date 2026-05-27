"use client";

import Script from "next/script";

interface PlausibleAnalyticsProps {
  domain: string;
}

export default function PlausibleAnalytics({ domain }: PlausibleAnalyticsProps) {
  if (!domain || domain === "yourdomain.com") {
    // Ne pas charger si le domaine n'est pas configuré
    return null;
  }

  return (
    <Script
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  );
}
