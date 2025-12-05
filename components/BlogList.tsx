"use client";

import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { motion } from "motion/react";
import { PostData } from "@/lib/posts";

interface BlogListProps {
  posts: PostData[];
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 20,
    },
  },
};

export default function BlogList({ posts }: BlogListProps) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {posts.map(({ id, date, title }) => (
        <motion.div key={id} variants={item}>
          <Link href={`/blog/${id}`} className="block">
            <Card className="hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
              <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{date}</CardDescription>
              </CardHeader>
              {posts.find((p) => p.id === id)?.description && (
                <CardContent>
                  <p className="text-muted-foreground line-clamp-2">
                    {posts.find((p) => p.id === id)?.description}
                  </p>
                </CardContent>
              )}
            </Card>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
