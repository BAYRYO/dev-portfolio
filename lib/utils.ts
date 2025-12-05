import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { isValidElement, type ReactNode } from "react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/&/g, "-and-") // Replace & with 'and'
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-"); // Replace multiple - with single -
}

export function extractText(children: ReactNode): string {
  if (typeof children === "string") {
    return children;
  }
  if (typeof children === "number") {
    return children.toString();
  }
  if (Array.isArray(children)) {
    return children.map((child) => extractText(child)).join("");
  }
  if (
    isValidElement<{ children?: ReactNode }>(children) &&
    children.props.children
  ) {
    return extractText(children.props.children);
  }
  return "";
}
