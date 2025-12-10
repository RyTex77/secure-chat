import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Loader2 } from "lucide-react";

interface CodeInputProps {
  onSubmit: (code: string) => void;
  isLoading?: boolean;
}

export function CodeInput({ onSubmit, isLoading }: CodeInputProps) {
  const [code, setCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim()) {
      onSubmit(code.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <Input
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Enter connection code..."
        className="flex-1 bg-secondary border-border font-mono tracking-wider text-foreground placeholder:text-muted-foreground focus:ring-primary focus:border-primary"
        disabled={isLoading}
      />
      <Button
        type="submit"
        disabled={!code.trim() || isLoading}
        className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <ArrowRight className="w-4 h-4" />
        )}
      </Button>
    </form>
  );
}
