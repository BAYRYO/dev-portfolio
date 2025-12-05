"use client";

import { useEffect, useState, useRef } from "react";
import { incrementView } from "@/app/actions";
import { Eye } from "lucide-react";

interface ViewCounterProps {
  slug: string;
  initialViews: number;
}

export default function ViewCounter({ slug, initialViews }: ViewCounterProps) {
  const [views, setViews] = useState(initialViews);
  const hasIncremented = useRef(false);

  useEffect(() => {
    if (!hasIncremented.current) {
      hasIncremented.current = true;
      incrementView(slug).then(() => {
        setViews((v) => v + 1);
      });
    }
  }, [slug]);

  return (
    <div className="flex items-center gap-1 text-muted-foreground text-sm">
      <Eye className="w-4 h-4" />
      <span>{views} vues</span>
    </div>
  );
}
