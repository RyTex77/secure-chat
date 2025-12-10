import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CodeDisplay } from "./CodeDisplay";
import { CodeInput } from "./CodeInput";
import { generateCode } from "@/lib/generateCode";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Zap, Link2 } from "lucide-react";

interface ConnectionScreenProps {
  onConnect: (roomId: string, code: string) => void;
}

export function ConnectionScreen({ onConnect }: ConnectionScreenProps) {
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleGenerateCode = async () => {
    setIsGenerating(true);
    try {
      const code = generateCode();
      const { data, error } = await supabase
        .from("chat_rooms")
        .insert({ code })
        .select()
        .single();

      if (error) throw error;
      
      setGeneratedCode(code);
      toast.success("Code generated! Share it with someone to connect.");
      onConnect(data.id, code);
    } catch (error) {
      console.error("Error generating code:", error);
      toast.error("Failed to generate code. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleJoinRoom = async (code: string) => {
    setIsConnecting(true);
    try {
      const { data, error } = await supabase
        .from("chat_rooms")
        .select()
        .eq("code", code)
        .maybeSingle();

      if (error) throw error;
      
      if (!data) {
        toast.error("Invalid code. Room not found.");
        return;
      }

      toast.success("Connected successfully!");
      onConnect(data.id, code);
    } catch (error) {
      console.error("Error joining room:", error);
      toast.error("Failed to connect. Please try again.");
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

      <div className="glass-card p-8 w-full max-w-md relative animate-slide-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4 glow-primary">
            <Zap className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-2">SecureChat</h1>
          <p className="text-muted-foreground">
            Connect instantly with a unique code
          </p>
        </div>

        <div className="space-y-6">
          {/* Generate Code Section */}
          <div className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Generate a code
            </h2>
            {generatedCode ? (
              <CodeDisplay code={generatedCode} />
            ) : (
              <Button
                onClick={handleGenerateCode}
                disabled={isGenerating}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-lg font-medium glow-primary"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Generate New Code"
                )}
              </Button>
            )}
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-glass px-4 text-muted-foreground">or</span>
            </div>
          </div>

          {/* Join Section */}
          <div className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <Link2 className="w-4 h-4" />
              Enter a code to connect
            </h2>
            <CodeInput onSubmit={handleJoinRoom} isLoading={isConnecting} />
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-8">
          Codes expire after 24 hours
        </p>
      </div>
    </div>
  );
}
