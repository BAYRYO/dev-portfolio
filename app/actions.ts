"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import matter from "gray-matter";
import { signIn, auth } from "@/auth";
import { AuthError, Session } from "next-auth";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { Prisma } from "@prisma/client";

import { slugify } from "@/lib/utils";

// --- Schemas & Types ---

const PostContentSchema = z.object({
  title: z.string().min(1, "Title is required"),
  date: z.string().or(z.date()).nullish(),
  description: z.string().nullish(),
});

const RegisterSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().optional(),
});

// --- Helpers ---

async function checkAuth() {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  return session as Session & { user: NonNullable<Session["user"]> };
}

function parsePostContent(content: string) {
  const { data, content: markdownContent } = matter(content);
  const parsedData = PostContentSchema.safeParse(data);

  if (!parsedData.success) {
    // If validation fails, use defaults but log warning
    console.warn("Invalid frontmatter:", parsedData.error);
    return {
      title: data.title || "Sans titre",
      date: data.date ? new Date(data.date) : new Date(),
      description: data.description || "",
      markdownContent,
    };
  }

  return {
    title: parsedData.data.title,
    date: parsedData.data.date ? new Date(parsedData.data.date) : new Date(),
    description: parsedData.data.description || "",
    markdownContent,
  };
}

// --- Actions ---

export async function savePost(slug: string, content: string) {
  try {
    await checkAuth();

    const { title, date, description, markdownContent } =
      parsePostContent(content);

    await prisma.post.update({
      where: { slug },
      data: {
        title,
        content: markdownContent,
        date,
        description,
      },
    });

    revalidatePath(`/blog/${slug}`);
    revalidatePath("/blog");
    return slug;
  } catch (error) {
    console.error("Failed to save post:", error);
    throw new Error("Failed to save post");
  }
}

export async function createPost(content: string) {
  let newSlug: string;

  try {
    const session = await checkAuth();
    const userId = session.user.id;

    const { title, date, description, markdownContent } =
      parsePostContent(content);

    let slug = slugify(title);
    let counter = 1;

    while (await prisma.post.findUnique({ where: { slug } })) {
      slug = `${slugify(title)}-${counter}`;
      counter++;
    }
    newSlug = slug;

    await prisma.post.create({
      data: {
        slug,
        title,
        content: markdownContent,
        date,
        description,
        published: true,
        authorId: userId,
      },
    });

    revalidatePath("/blog");
    return newSlug;
  } catch (error) {
    console.error("Failed to create post:", error);
    throw new Error("Failed to create post");
  }
}

export async function deletePost(slug: string) {
  try {
    await checkAuth();

    await prisma.post.delete({
      where: { slug },
    });

    revalidatePath("/blog");
    return true;
  } catch (error) {
    console.error("Failed to delete post:", error);
    throw new Error("Failed to delete post");
  }
}

export async function authenticate(
  prevState: string | undefined,
  formData: FormData
) {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Invalid credentials.";
        default:
          return "Something went wrong.";
      }
    }
    throw error;
  }
}

export async function registerUser(
  prevState: string | undefined,
  formData: FormData
) {
  const validatedFields = RegisterSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    name: formData.get("name"),
  });

  if (!validatedFields.success) {
    return "Invalid fields. Failed to register.";
  }

  const { email, password, name } = validatedFields.data;
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        return "User already exists.";
      }
    }
    throw error;
  }

  redirect("/login");
}

export async function incrementView(slug: string) {
  try {
    await prisma.post.update({
      where: { slug },
      data: {
        views: {
          increment: 1,
        },
      },
    });
  } catch (error) {
    console.error("Failed to increment view:", error);
    // Don't throw, just log
  }
}

export async function toggleLike(postId: string) {
  try {
    const session = await checkAuth();
    const userId = session.user.id!;

    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId,
          postId,
        },
      },
    });

    if (existingLike) {
      await prisma.like.delete({
        where: { id: existingLike.id },
      });
      revalidatePath("/blog"); // Revalidate broadly or specific path
      return false; // Liked: false
    } else {
      await prisma.like.create({
        data: {
          userId,
          postId,
        },
      });
      revalidatePath("/blog");
      return true; // Liked: true
    }
  } catch (error) {
    console.error("Failed to toggle like:", error);
    throw new Error("Failed to toggle like");
  }
}

export async function addComment(
  postId: string,
  content: string,
  parentId?: string
) {
  try {
    const session = await checkAuth();
    const userId = session.user.id!;

    const comment = await prisma.comment.create({
      data: {
        content,
        postId,
        authorId: userId,
        parentId,
      },
    });

    revalidatePath("/blog");
    return comment;
  } catch (error) {
    console.error("Failed to add comment:", error);
    throw new Error("Failed to add comment");
  }
}
