"use client";

import { useEffect, useState } from "react";
import { getBusinessOpenStatus, type OpenStatus } from "@/lib/hours";

interface Props {
  compact?: boolean;
}

export function OpenStatusBadge({ compact = false }: Props) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    setStatus(getBusinessOpenStatus());
    const timer = setInterval(() => {
      setStatus(getBusinessOpenStatus());
    }, 60_000);
    return () => clearInterval(timer);
  }, []);

  if (!status) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
        <span className="h-2 w-2 rounded-full bg-slate-400" />
        Mon–Fri 8AM–8PM · Sat 8AM–5:30PM
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        {status.isOpen && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex rounded-full h-2 w-2 ${
            status.isOpen ? "bg-emerald-400" : "bg-amber-400"
          }`}
        />
      </span>
      <span className={status.isOpen ? "text-emerald-300 font-semibold" : "text-amber-300 font-semibold"}>
        {status.label}
      </span>
      {!compact && <span className="text-slate-300">· {status.detail}</span>}
    </span>
  );
}
