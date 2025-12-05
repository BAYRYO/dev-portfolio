"use client";

import { useState, useTransition } from "react";
import { toggleLike } from "@/app/actions";
import { Heart } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface LikeButtonProps {
  postId: string;
  initialLikes: number;
  initialIsLiked: boolean;
}

export default function LikeButton({
  postId,
  initialLikes,
  initialIsLiked,
}: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [isPending, startTransition] = useTransition();

  const handleLike = () => {
    const newIsLiked = !isLiked;
    setIsLiked(newIsLiked);
    setLikes((prev) => (newIsLiked ? prev + 1 : prev - 1));

    startTransition(async () => {
      try {
        await toggleLike(postId);
      } catch {
        setIsLiked(!newIsLiked);
        setLikes((prev) => (!newIsLiked ? prev + 1 : prev - 1));
        toast.error("Une erreur est survenue lors du like.");
      }
    });
  };

  return (
    <Toggle
      variant="outline"
      size="sm"
      pressed={isLiked}
      onPressedChange={handleLike}
      disabled={isPending}
      className={cn(
        "gap-2",
        isLiked &&
          "text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 border-red-200 dark:border-red-900/30"
      )}
      aria-label="Toggle like"
    >
      <Heart className={cn("w-4 h-4", isLiked && "fill-current")} />
      <span>{likes}</span>
    </Toggle>
  );
}
