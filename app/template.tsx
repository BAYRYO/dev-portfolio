"use client";

import { FadeIn } from "@/components/FadeIn";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <FadeIn duration={0.6} yOffset={10} className="min-h-screen">
      {children}
    </FadeIn>
  );
}
