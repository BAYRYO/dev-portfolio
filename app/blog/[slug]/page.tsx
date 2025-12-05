import type { Metadata } from "next";
import type { User } from "@prisma/client";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPostIds } from "@/lib/posts";
import { prisma } from "@/lib/prisma";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { auth } from "@/auth";

import { MarkdownComponents } from "@/components/MarkdownComponents";
import { Button } from "@/components/ui/button";
import { TableOfContents } from "@/components/TableOfContents";
import DeletePostButton from "@/components/DeletePostButton";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import ViewCounter from "@/components/ViewCounter";
import LikeButton from "@/components/LikeButton";
import CommentSection from "@/components/CommentSection";
import { UserAvatar } from "@/components/UserAvatar";

export async function generateStaticParams() {
  const paths = await getAllPostIds();
  return paths.map((path) => path.params);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.post.findUnique({
    where: { slug },
    select: { title: true },
  });

  if (!post) {
    return { title: "Article non trouvé" };
  }

  return {
    title: post.title,
  };
}

export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await auth();

  const post = await prisma.post.findUnique({
    where: { slug },
    include: {
      author: true,
      likes: true,
      comments: {
        where: { parentId: null },
        orderBy: { createdAt: "desc" },
        include: {
          author: true,
          replies: {
            include: { author: true },
            orderBy: { createdAt: "asc" },
          },
        },
      },
    },
  });

  if (!post) {
    notFound();
  }

  const userId = session?.user?.id;
  const isLiked = userId
    ? post.likes.some((like) => like.userId === userId)
    : false;

  // Transform comments to match the expected type if necessary,
  // but Prisma return type should match reasonably well if we type it right.
  // The CommentSection expects a specific structure.

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-8 max-w-3xl mx-auto xl:mx-0">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/blog">Blog</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{post.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        {session?.user && (
          <ButtonGroup>
            <Button asChild variant="outline">
              <Link href={`/blog/${slug}/edit`}>Éditer</Link>
            </Button>
            <DeletePostButton slug={slug} />
          </ButtonGroup>
        )}
      </div>

      <div className="xl:grid xl:grid-cols-[1fr_300px] xl:gap-12">
        <article className="max-w-3xl mx-auto xl:mx-0">
          <header className="mb-8 space-y-4">
            <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">
              {post.title}
            </h1>
            <div className="flex items-center justify-between text-muted-foreground">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <UserAvatar
                    name={post.author?.name}
                    image={post.author?.image}
                    className="h-8 w-8"
                  />
                  <span className="text-sm font-medium">
                    {post.author?.name || "Anonyme"}
                  </span>
                </div>
                <span className="text-sm">
                  {post.date.toLocaleDateString("fr-FR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <ViewCounter slug={slug} initialViews={post.views} />
            </div>
          </header>

          <div className="prose prose-zinc dark:prose-invert max-w-none mb-12">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={MarkdownComponents}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          <div className="border-t border-border/40 pt-8 space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">
                Cet article vous a plu ?
              </h3>
              <LikeButton
                postId={post.id}
                initialLikes={post.likes.length}
                initialIsLiked={isLiked}
              />
            </div>

            <CommentSection
              postId={post.id}
              comments={post.comments}
              currentUser={session?.user as User} // Cast to match User type
            />
          </div>
        </article>

        <aside className="hidden xl:block space-y-8">
          <div className="sticky top-24">
            <TableOfContents content={post.content} />
          </div>
        </aside>
      </div>
    </div>
  );
}
