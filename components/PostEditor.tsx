"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import TiptapEditor from "./TiptapEditor";

import { useRouter } from "next/navigation";

interface PostEditorProps {
  initialTitle?: string;
  initialDate?: string;
  initialDescription?: string;
  initialBody?: string;
  onSave: (content: string) => Promise<string | void>;
}

export default function PostEditor({
  initialTitle = "",
  initialDate = new Date().toISOString().split("T")[0],
  initialDescription = "",
  initialBody = "",
  onSave,
}: PostEditorProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialTitle);
  const [date, setDate] = useState<Date | undefined>(
    initialDate ? new Date(initialDate) : undefined
  );
  const [description, setDescription] = useState(initialDescription);
  const [body, setBody] = useState(initialBody);

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const fullContent = `---
title: ${title}
date: ${date ? format(date, "yyyy-MM-dd") : ""}
description: ${description}
---

${body}`;
      const slug = await onSave(fullContent);
      toast.success("Article sauvegardé avec succès !");
      if (slug) {
        router.push(`/blog/${slug}`);
      }
    } catch (error) {
      if (error instanceof Error && error.message === "NEXT_REDIRECT") {
        throw error;
      }
      console.error("Failed to save post:", error);
      toast.error("Erreur lors de la sauvegarde de l'article.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Éditeur d&apos;article</h1>
        <div className="flex gap-4">
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving && <Spinner className="mr-2 h-4 w-4" />}
            {isSaving ? "Sauvegarde..." : "Sauvegarder"}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 mb-6 p-6 border rounded-lg bg-card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title">Titre</Label>
            <Input
              id="title"
              value={title || ""}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Titre de l'article"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={description || ""}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description de l'article"
            rows={2}
          />
        </div>
      </div>

      <div className="flex">
        <div className="flex-1 h-full">
          <TiptapEditor content={body || ""} onChange={setBody} />
        </div>
      </div>
    </div>
  );
}
