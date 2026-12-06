"use client";

import { useEffect } from "react";

export function PageView() {
  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith("/admin")) return;
    void fetch("/api/collect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path, referrer: document.referrer }),
      keepalive: true,
    });
  }, []);
  return null;
}
