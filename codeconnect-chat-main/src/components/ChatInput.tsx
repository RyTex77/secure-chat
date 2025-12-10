import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Image, Loader2, X } from "lucide-react";

interface ChatInputProps {
  onSend: (content: string, mediaFile?: File) => void;
  isLoading?: boolean;
}

export function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() || mediaFile) {
      onSend(message.trim(), mediaFile || undefined);
      setMessage("");
      setMediaFile(null);
      setMediaPreview(null);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMediaFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setMediaPreview(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const removeMedia = () => {
    setMediaFile(null);
    setMediaPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {mediaPreview && (
        <div className="relative inline-block animate-scale-in">
          <img
            src={mediaPreview}
            alt="Preview"
            className="max-h-32 rounded-lg border border-border"
          />
          <button
            type="button"
            onClick={removeMedia}
            className="absolute -top-2 -right-2 p-1 rounded-full bg-destructive text-destructive-foreground"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}
      <div className="flex gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => fileInputRef.current?.click()}
          className="shrink-0 bg-secondary border-border hover:bg-muted hover:border-primary/50 transition-colors"
          disabled={isLoading}
        >
          <Image className="w-4 h-4 text-muted-foreground" />
        </Button>
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-secondary border-border text-foreground placeholder:text-muted-foreground focus:ring-primary focus:border-primary"
          disabled={isLoading}
        />
        <Button
          type="submit"
          disabled={(!message.trim() && !mediaFile) || isLoading}
          className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </Button>
      </div>
    </form>
  );
}
