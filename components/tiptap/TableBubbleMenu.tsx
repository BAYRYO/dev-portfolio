import { useState, useEffect } from "react";
import { Editor } from "@tiptap/react";
import { Button } from "@/components/ui/button";
import {
  Table as TableIcon,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Trash2,
  X,
} from "lucide-react";

export const TableBubbleMenu = ({ editor }: { editor: Editor }) => {
  const [position, setPosition] = useState<{
    top: number;
    left: number;
    placement: "left" | "right";
  } | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const updatePosition = () => {
      if (!editor.isActive("table")) {
        setPosition(null);
        return;
      }

      const { from } = editor.state.selection;
      // Get the coordinates of the cursor
      const start = editor.view.coordsAtPos(from);

      const isRightHalf = start.left > window.innerWidth / 2;

      setPosition({
        top: start.top,
        left: start.left,
        placement: isRightHalf ? "left" : "right",
      });
    };

    editor.on("selectionUpdate", updatePosition);
    editor.on("update", updatePosition);
    editor.on("transaction", updatePosition);

    // Initial check
    updatePosition();

    return () => {
      editor.off("selectionUpdate", updatePosition);
      editor.off("update", updatePosition);
      editor.off("transaction", updatePosition);
    };
  }, [editor]);

  if (!position) return null;

  if (!isExpanded) {
    return (
      <div
        className="fixed z-50 bg-background border rounded-md shadow-md"
        style={{
          top: position.top - 10,
          left: position.left,
          transform: "translate(-50%, -100%)",
        }}
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(true)}
          className="h-8 px-2 flex gap-2"
        >
          <TableIcon className="h-4 w-4" />
          <span className="text-xs">Tableau</span>
        </Button>
      </div>
    );
  }

  return (
    <div
      className="fixed z-50 grid grid-cols-3 gap-2 p-2 bg-background border rounded-xl shadow-lg items-center justify-items-center"
      style={{
        top: position.top - 10,
        left: position.left,
        transform: "translate(-50%, -100%)",
      }}
    >
      {/* Close Button */}
      <div className="absolute top-1 right-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsExpanded(false)}
          className="h-4 w-4 rounded-full hover:bg-muted"
        >
          <X className="h-3 w-3" />
        </Button>
      </div>

      {/* Top: Add Row Before */}
      <div className="col-start-2 mt-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => editor.chain().focus().addRowBefore().run()}
          disabled={!editor.can().chain().focus().addRowBefore().run()}
          title="Ajouter ligne avant"
          className="h-8 px-2 flex gap-1"
        >
          <ArrowUp className="h-4 w-4" />
          <span className="text-xs">Ligne</span>
        </Button>
      </div>

      {/* Left: Add Column Before */}
      <div className="col-start-1">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => editor.chain().focus().addColumnBefore().run()}
          disabled={!editor.can().chain().focus().addColumnBefore().run()}
          title="Ajouter colonne avant"
          className="h-8 px-2 flex gap-1"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-xs">Colonne</span>
        </Button>
      </div>

      {/* Center: Delete Actions */}
      <div className="col-start-2 flex flex-col gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().deleteColumn().run()}
          disabled={!editor.can().chain().focus().deleteColumn().run()}
          title="Supprimer colonne"
          className="h-7 px-2 flex gap-1 text-destructive hover:text-destructive hover:bg-destructive/10 justify-start"
        >
          <Trash2 className="h-3 w-3" />
          <span className="text-[10px]">Colonne</span>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().deleteRow().run()}
          disabled={!editor.can().chain().focus().deleteRow().run()}
          title="Supprimer ligne"
          className="h-7 px-2 flex gap-1 text-destructive hover:text-destructive hover:bg-destructive/10 justify-start"
        >
          <Trash2 className="h-3 w-3" />
          <span className="text-[10px]">Ligne</span>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().deleteTable().run()}
          disabled={!editor.can().chain().focus().deleteTable().run()}
          title="Supprimer tableau"
          className="h-7 px-2 flex gap-1 text-destructive hover:text-destructive hover:bg-destructive/10 justify-start"
        >
          <Trash2 className="h-3 w-3" />
          <span className="text-[10px]">Tableau</span>
        </Button>
      </div>

      {/* Right: Add Column After */}
      <div className="col-start-3">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => editor.chain().focus().addColumnAfter().run()}
          disabled={!editor.can().chain().focus().addColumnAfter().run()}
          title="Ajouter colonne après"
          className="h-8 px-2 flex gap-1"
        >
          <span className="text-xs">Colonne</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Bottom: Add Row After */}
      <div className="col-start-2 mb-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => editor.chain().focus().addRowAfter().run()}
          disabled={!editor.can().chain().focus().addRowAfter().run()}
          title="Ajouter ligne après"
          className="h-8 px-2 flex gap-1"
        >
          <ArrowDown className="h-4 w-4" />
          <span className="text-xs">Ligne</span>
        </Button>
      </div>
    </div>
  );
};
