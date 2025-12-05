"use client";

import "@/app/editor.css";
import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Markdown } from "tiptap-markdown";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import BubbleMenuExtension from "@tiptap/extension-bubble-menu";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { all, createLowlight } from "lowlight";
import "highlight.js/styles/github-dark.css";

import { MenuBar } from "@/components/tiptap/MenuBar";
import { TableBubbleMenu } from "@/components/tiptap/TableBubbleMenu";
import { CodeBlockBubbleMenu } from "@/components/tiptap/CodeBlockBubbleMenu";

interface TiptapEditorProps {
  content: string;
  onChange: (content: string) => void;
}

interface MarkdownNode {
  attrs: {
    alt?: string;
    src: string;
  };
}

interface MarkdownState {
  write: (text: string) => void;
  esc: (text: string) => string;
  closeBlock: (node: MarkdownNode) => void;
}

interface MarkdownStorage {
  markdown: {
    getMarkdown: () => string;
  };
}

export default function TiptapEditor({ content, onChange }: TiptapEditorProps) {
  const [, forceUpdate] = useState(0);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false,
      }),
      CodeBlockLowlight.configure({
        lowlight: createLowlight(all),
        tabSize: 4,
        enableTabIndentation: true,
        defaultLanguage: "auto",
      }),
      Markdown.configure({
        html: false,
        transformPastedText: true,
        transformCopiedText: true,
        breaks: true,
      }),
      Link.configure({
        openOnClick: false,
      }),
      Image.extend({
        addStorage() {
          return {
            markdown: {
              serialize(state: MarkdownState, node: MarkdownNode) {
                state.write(
                  `![${state.esc(node.attrs.alt || "")}](${state.esc(
                    node.attrs.src
                  )})`
                );
                state.closeBlock(node);
              },
            },
          };
        },
      }).configure({
        inline: false,
        allowBase64: true,
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      BubbleMenuExtension,
    ],
    content,
    editorProps: {
      attributes: {
        class: "mx-auto focus:outline-none max-w-none dark:prose-invert",
      },
    },
    onUpdate: ({ editor }) => {
      // Safe cast as we know the extension is loaded
      const storage = editor.storage as unknown as MarkdownStorage;
      onChange(storage.markdown.getMarkdown());
    },
    onTransaction: () => {
      forceUpdate((x) => x + 1);
    },
    immediatelyRender: false,
  });

  return (
    <div className="border rounded-lg bg-background relative">
      <MenuBar editor={editor} />
      {editor && <TableBubbleMenu editor={editor} />}
      {editor && <CodeBlockBubbleMenu editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  );
}
