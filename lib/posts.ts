import { prisma } from "./prisma";

export interface PostData {
  id: string;
  slug: string;
  date: string;
  title: string;
  content: string;
  description?: string | null;
}

export async function getSortedPostsData(): Promise<PostData[]> {
  const posts = await prisma.post.findMany({
    where: {
      published: true,
    },
    orderBy: {
      date: "desc",
    },
    select: {
      slug: true,
      title: true,
      date: true,
      description: true,
      content: true,
    },
  });

  return posts.map((post) => ({
    id: post.slug,
    slug: post.slug,
    title: post.title,
    date: post.date.toISOString().split("T")[0],
    description: post.description,
    content: post.content,
  }));
}

export async function getAllPostIds() {
  const posts = await prisma.post.findMany({
    where: {
      published: true,
    },
    select: {
      slug: true,
    },
  });

  return posts.map((post) => ({
    params: {
      slug: post.slug,
    },
  }));
}

export async function getPostData(slug: string): Promise<PostData> {
  const post = await prisma.post.findUnique({
    where: {
      slug: slug,
    },
  });

  if (!post) {
    throw new Error(`Post with slug "${slug}" not found`);
  }

  return {
    id: post.slug,
    slug: post.slug,
    title: post.title,
    date: post.date.toISOString().split("T")[0],
    description: post.description,
    content: post.content,
  };
}
