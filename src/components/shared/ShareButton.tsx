"use client";

import { useState } from "react";
import { CheckIcon, Share2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ShareButtonProps {
  title: string;
  labels: { button: string; copied: string; failed: string };
}

/**
 * Shares the current page through the device's share sheet; where there is
 * none, copies the link. No third-party script.
 */
export function ShareButton({ title, labels }: ShareButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function share() {
    const url = window.location.origin + window.location.pathname;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        // Closing the share sheet is a choice, not a failure; anything else falls back to copying.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-col items-start gap-2 md:items-end">
      <Button size="lg" variant="outline" onClick={share}>
        {status === "copied" ? <CheckIcon aria-hidden="true" /> : <Share2Icon aria-hidden="true" />}
        {labels.button}
      </Button>
      <p role="status" className="text-[length:var(--text-sm)] text-ink-2">
        {status === "idle" ? "" : labels[status]}
      </p>
    </div>
  );
}
