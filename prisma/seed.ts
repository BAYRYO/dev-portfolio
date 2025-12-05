import { PrismaClient, Prisma } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const postsData: Prisma.PostCreateInput[] = [
  {
    title: "First Post",
    slug: "first-post",
    content: "# This is the first post",
    date: new Date(),
    description: "This is the first post description",
    published: true,
  },
  {
    title: "Second Post",
    slug: "second-post",
    content: "# This is the second post",
    date: new Date(),
    description: "This is the second post description",
    published: true,
  },
];

export async function main() {
  for (const p of postsData) {
    await prisma.post.create({ data: p });
  }
}

main();
