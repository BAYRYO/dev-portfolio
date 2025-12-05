import { useState, useEffect } from "react";
import { Editor } from "@tiptap/react";
import { Code } from "lucide-react";

export const CodeBlockBubbleMenu = ({ editor }: { editor: Editor }) => {
  const [position, setPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);

  useEffect(() => {
    const updatePosition = () => {
      if (!editor.isActive("codeBlock")) {
        setPosition(null);
        return;
      }

      const { from } = editor.state.selection;
      const start = editor.view.coordsAtPos(from);

      setPosition({
        top: start.top,
        left: start.left,
      });
    };

    editor.on("selectionUpdate", updatePosition);
    editor.on("update", updatePosition);
    editor.on("transaction", updatePosition);

    updatePosition();

    return () => {
      editor.off("selectionUpdate", updatePosition);
      editor.off("update", updatePosition);
      editor.off("transaction", updatePosition);
    };
  }, [editor]);

  if (!position) return null;

  const languages = [
    { value: "auto", label: "Auto" },
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "html", label: "HTML" },
    { value: "css", label: "CSS" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "c", label: "C" },
    { value: "cpp", label: "C++" },
    { value: "go", label: "Go" },
    { value: "rust", label: "Rust" },
    { value: "sql", label: "SQL" },
    { value: "json", label: "JSON" },
    { value: "bash", label: "Bash" },
    { value: "markdown", label: "Markdown" },
    { value: "text", label: "Text" },
  ];

  const currentLanguage = editor.getAttributes("codeBlock").language || "auto";

  return (
    <div
      className="fixed z-50 bg-background border rounded-md shadow-md p-1 flex items-center gap-2"
      style={{
        top: position.top - 10,
        left: position.left,
        transform: "translate(0, -100%)",
      }}
    >
      <Code className="h-4 w-4 text-muted-foreground" />
      <select
        value={currentLanguage}
        onChange={(e) =>
          editor
            .chain()
            .focus()
            .updateAttributes("codeBlock", { language: e.target.value })
            .run()
        }
        className="h-6 text-xs bg-transparent border-none focus:ring-0 cursor-pointer"
      >
        {languages.map((lang) => (
          <option key={lang.value} value={lang.value}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
};
