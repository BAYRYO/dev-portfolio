import type { ComponentPropsWithoutRef } from "react";
import { Components } from "react-markdown";
import { slugify, extractText } from "@/lib/utils";

export const MarkdownComponents: Components = {
  h1: ({ ...props }) => {
    const id = slugify(extractText(props.children) || "");
    return (
      <h1
        id={id}
        className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance mt-8 mb-4"
        {...props}
      />
    );
  },
  h2: ({ ...props }) => {
    const id = slugify(extractText(props.children) || "");
    return (
      <h2
        id={id}
        className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight transition-colors first:mt-0 mt-10 mb-4"
        {...props}
      />
    );
  },
  h3: ({ ...props }) => {
    const id = slugify(extractText(props.children) || "");
    return (
      <h3
        id={id}
        className="scroll-m-20 text-2xl font-semibold tracking-tight mt-8 mb-4"
        {...props}
      />
    );
  },
  h4: ({ ...props }) => {
    const id = slugify(extractText(props.children) || "");
    return (
      <h4
        id={id}
        className="scroll-m-20 text-xl font-semibold tracking-tight mt-6 mb-4"
        {...props}
      />
    );
  },
  p: ({ ...props }) => (
    <p className="leading-7 [&:not(:first-child)]:mt-6" {...props} />
  ),
  blockquote: ({ ...props }) => (
    <blockquote className="mt-6 border-l-2 pl-6 italic" {...props} />
  ),
  ul: ({ ...props }) => (
    <ul className="my-6 ml-6 list-disc [&>li]:mt-2" {...props} />
  ),
  ol: ({ ...props }) => (
    <ol className="my-6 ml-6 list-decimal [&>li]:mt-2" {...props} />
  ),
  li: ({ ...props }) => <li className="mt-2" {...props} />,
  pre: ({ ...props }) => (
    <pre className="bg-muted p-4 rounded-lg overflow-x-auto my-6" {...props} />
  ),
  code: ({
    inline,
    className,
    children,
    ...props
  }: ComponentPropsWithoutRef<"code"> & { inline?: boolean }) => {
    if (inline) {
      return (
        <code
          className={`bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold ${
            className || ""
          }`}
          {...props}
        >
          {children}
        </code>
      );
    }
    return (
      <code className={`font-mono text-sm ${className || ""}`} {...props}>
        {children}
      </code>
    );
  },
  table: ({ ...props }) => (
    <div className="my-6 w-full overflow-y-auto">
      <table className="w-full" {...props} />
    </div>
  ),
  thead: ({ ...props }) => <thead {...props} />,
  tbody: ({ ...props }) => <tbody {...props} />,
  tr: ({ ...props }) => (
    <tr className="even:bg-muted m-0 border-t p-0" {...props} />
  ),
  th: ({ ...props }) => (
    <th
      className="border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right"
      {...props}
    />
  ),
  td: ({ ...props }) => (
    <td
      className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right"
      {...props}
    />
  ),
  a: ({ ...props }) => (
    <a
      className="text-primary font-medium underline underline-offset-4"
      {...props}
    />
  ),
  img: ({ ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="rounded-md border my-6" alt={props.alt || ""} {...props} />
  ),
};
