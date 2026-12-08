"use client";

import { useEffect } from "react";

const KEY = "dz_lead_source";

/** Remembers how the visitor first arrived (UTM tags, referrer, landing page) for lead-source reporting. */
export function LeadSourceTracker() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
      const p = new URLSearchParams(window.location.search);
      const data = {
        utmSource: p.get("utm_source") || "",
        utmMedium: p.get("utm_medium") || "",
        utmCampaign: p.get("utm_campaign") || "",
        referrer: document.referrer && !document.referrer.includes(window.location.host) ? document.referrer : "",
        landingPage: window.location.pathname,
      };
      sessionStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      /* storage unavailable — ignore */
    }
  }, []);
  return null;
}

export function readLeadSource(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}
