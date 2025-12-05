import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getSortedPostsData } from "../../lib/posts";
import BlogList from "@/components/BlogList";
import { auth } from "@/auth";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
} from "@/components/ui/empty";
import { FileText } from "lucide-react";

export default async function Blog() {
  const session = await auth();
  const allPostsData = await getSortedPostsData();

  if (allPostsData.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-8">
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Blog</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-bold">Blog</h1>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm py-12">
          <Empty>
            <EmptyMedia>
              <FileText className="size-8 text-muted-foreground" />
            </EmptyMedia>
            <EmptyHeader>
              <EmptyTitle>Aucun article</EmptyTitle>
              <EmptyDescription>
                Il n&apos;y a pas encore d&apos;articles publiés.
              </EmptyDescription>
            </EmptyHeader>
            {session?.user && (
              <EmptyContent>
                <Button asChild>
                  <Link href="/blog/new">Nouvel Article</Link>
                </Button>
              </EmptyContent>
            )}
          </Empty>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="mb-8">
        <Breadcrumb className="mb-4">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Blog</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">Blog</h1>
          {session?.user && (
            <Button asChild>
              <Link href="/blog/new">Nouvel Article</Link>
            </Button>
          )}
        </div>
      </div>
      <BlogList posts={allPostsData} />
    </div>
  );
}
