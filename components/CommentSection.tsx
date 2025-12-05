"use client";

import { useState, useTransition } from "react";
import { addComment } from "@/app/actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";
import { MessageSquare, Reply } from "lucide-react";
import { toast } from "sonner";
import type { User } from "@prisma/client";

// Define a type that matches the structure we'll fetch
type CommentWithAuthor = {
  id: string;
  content: string;
  createdAt: Date;
  parentId: string | null;
  author: {
    name: string | null;
    image: string | null;
  };
  replies?: CommentWithAuthor[];
};

interface CommentSectionProps {
  postId: string;
  comments: CommentWithAuthor[];
  currentUser?: User | null;
}

export default function CommentSection({
  postId,
  comments,
  currentUser,
}: CommentSectionProps) {
  const [content, setContent] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent, parentId?: string) => {
    e.preventDefault();
    if (!content.trim()) return;

    startTransition(async () => {
      try {
        await addComment(postId, content, parentId);
        setContent("");
        setReplyingTo(null);
        toast.success("Commentaire ajouté !");
      } catch {
        toast.error("Erreur lors de l'ajout du commentaire.");
      }
    });
  };

  return (
    <div className="space-y-8">
      <h3 className="text-2xl font-bold flex items-center gap-2">
        <MessageSquare className="w-6 h-6" />
        Commentaires ({comments.length})
      </h3>

      {/* Main Comment Form */}
      {currentUser ? (
        <form onSubmit={(e) => handleSubmit(e)} className="space-y-4">
          <div className="flex gap-4">
            <Avatar>
              <AvatarImage src={currentUser.image || undefined} />
              <AvatarFallback>
                {currentUser.name?.slice(0, 2).toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
              <Textarea
                placeholder="Ajouter un commentaire..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                disabled={isPending}
              />
              <Button type="submit" disabled={isPending || !content.trim()}>
                {isPending ? "Envoi..." : "Commenter"}
              </Button>
            </div>
          </div>
        </form>
      ) : (
        <div className="bg-muted/50 p-4 rounded-lg text-center text-muted-foreground">
          Connectez-vous pour participer à la discussion.
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="space-y-4">
            <div className="flex gap-4">
              <Avatar>
                <AvatarImage src={comment.author.image || undefined} />
                <AvatarFallback>
                  {comment.author.name?.slice(0, 2).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">
                    {comment.author.name || "Utilisateur inconnu"}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(comment.createdAt), {
                      addSuffix: true,
                      locale: fr,
                    })}
                  </span>
                </div>
                <p className="text-sm">{comment.content}</p>
                {currentUser && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 text-muted-foreground hover:text-foreground"
                    onClick={() => setReplyingTo(comment.id)}
                  >
                    <Reply className="w-3 h-3 mr-1" />
                    Répondre
                  </Button>
                )}
              </div>
            </div>

            {/* Reply Form */}
            {replyingTo === comment.id && currentUser && (
              <form
                onSubmit={(e) => handleSubmit(e, comment.id)}
                className="ml-12 space-y-4"
              >
                <div className="flex gap-4">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={currentUser.image || undefined} />
                    <AvatarFallback>
                      {currentUser.name?.slice(0, 2).toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <Textarea
                      placeholder="Votre réponse..."
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      disabled={isPending}
                      className="min-h-[80px]"
                    />
                    <div className="flex gap-2">
                      <Button
                        type="submit"
                        size="sm"
                        disabled={isPending || !content.trim()}
                      >
                        {isPending ? "Envoi..." : "Répondre"}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setReplyingTo(null)}
                      >
                        Annuler
                      </Button>
                    </div>
                  </div>
                </div>
              </form>
            )}

            {/* Replies List */}
            {comment.replies && comment.replies.length > 0 && (
              <div className="ml-12 space-y-4 border-l-2 pl-4 border-muted">
                {comment.replies.map((reply) => (
                  <div key={reply.id} className="flex gap-4">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={reply.author.image || undefined} />
                      <AvatarFallback>
                        {reply.author.name?.slice(0, 2).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">
                          {reply.author.name || "Utilisateur inconnu"}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatDistanceToNow(new Date(reply.createdAt), {
                            addSuffix: true,
                            locale: fr,
                          })}
                        </span>
                      </div>
                      <p className="text-sm">{reply.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
