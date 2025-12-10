import { useState } from "react";
import { Copy, Trash2, Check, MoreVertical } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface MessageBubbleProps {
  content: string;
  mediaUrl?: string | null;
  isOwn: boolean;
  timestamp: string;
  isDeleted?: boolean;
  onDelete?: () => void;
}

export function MessageBubble({
  content,
  mediaUrl,
  isOwn,
  timestamp,
  isDeleted,
  onDelete,
}: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (content) {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      toast.success("Message copied!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isDeleted) {
    return (
      <div className={`flex ${isOwn ? "justify-end" : "justify-start"} animate-fade-in`}>
        <div className="px-4 py-2 rounded-2xl bg-muted/50 border border-border/50">
          <p className="text-muted-foreground italic text-sm">Message deleted</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"} group animate-fade-in`}>
      <div className={`relative max-w-[75%] ${isOwn ? "order-1" : "order-2"}`}>
        <div
          className={`px-4 py-3 rounded-2xl ${
            isOwn ? "message-bubble-own rounded-br-md" : "message-bubble-other rounded-bl-md"
          }`}
        >
          {mediaUrl && (
            <img
              src={mediaUrl}
              alt="Media"
              className="max-w-full rounded-lg mb-2"
            />
          )}
          {content && <p className="text-foreground break-words">{content}</p>}
          <span className="text-xs text-muted-foreground mt-1 block">
            {new Date(timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>

        <div
          className={`absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity ${
            isOwn ? "-left-10" : "-right-10"
          }`}
        >
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1.5 rounded-full bg-secondary hover:bg-muted transition-colors">
                <MoreVertical className="w-4 h-4 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={isOwn ? "end" : "start"} className="bg-popover border-border">
              <DropdownMenuItem onClick={handleCopy} className="cursor-pointer">
                {copied ? (
                  <Check className="w-4 h-4 mr-2 text-success" />
                ) : (
                  <Copy className="w-4 h-4 mr-2" />
                )}
                Copy
              </DropdownMenuItem>
              {isOwn && onDelete && (
                <DropdownMenuItem
                  onClick={onDelete}
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
