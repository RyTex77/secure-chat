import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface CodeDisplayProps {
  code: string;
}

export function CodeDisplay({ code }: CodeDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Code copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <div className="code-display flex items-center justify-between gap-4">
        <span className="text-lg tracking-widest">{code}</span>
        <button
          onClick={handleCopy}
          className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors"
          aria-label="Copy code"
        >
          {copied ? (
            <Check className="w-4 h-4 text-success" />
          ) : (
            <Copy className="w-4 h-4 text-primary" />
          )}
        </button>
      </div>
    </div>
  );
}
