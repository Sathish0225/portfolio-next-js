"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ShareButtonProps {
  title: string;
  text?: string;
  label?: string;
  variant?: "default" | "outline";
}

export function ShareButton({
  title,
  text,
  label = "Share",
  variant = "outline",
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // The user closed the share sheet or the clipboard was unavailable.
    }
  };

  return (
    <Button variant={variant} onClick={share} className="gap-2 rounded-full">
      {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
      {copied ? "Link copied" : label}
    </Button>
  );
}
