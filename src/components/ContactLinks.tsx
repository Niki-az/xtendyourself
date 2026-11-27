"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import { SITE } from "@/lib/site";

// Both links use padding + an equal negative margin so the clickable/tap area
// is >=48px without shifting surrounding layout or changing visible size.
const TAP_TARGET = "inline-flex items-center -m-2.5 p-2.5";

export function TelLink({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <a
      href={`tel:${SITE.phoneE164}`}
      data-track="call"
      onClick={() => trackEvent("click_to_call", { phone: SITE.phone })}
      aria-label={`Call ${SITE.name} at ${SITE.phone}`}
      className={`${TAP_TARGET} ${className}`}
    >
      {children}
    </a>
  );
}

export function SmsLink({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <a
      href={`sms:${SITE.textE164}`}
      data-track="sms"
      onClick={() => trackEvent("click_to_text", { phone: SITE.textNumber })}
      aria-label={`Text ${SITE.name} at ${SITE.textNumber}`}
      className={`${TAP_TARGET} ${className}`}
    >
      {children}
    </a>
  );
}
