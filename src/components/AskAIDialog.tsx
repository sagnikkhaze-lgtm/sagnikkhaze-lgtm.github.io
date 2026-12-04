import { useState, useEffect, useRef, useCallback } from "react";
import { X, Sparkles, Send, Bot, User } from "lucide-react";
import { askProjectAI } from "@/lib/ai";

type Message = {
  sender: "user" | "ai";
  text: string;
};

export function AskAIDialog({
  itemTitle,
  itemContext,
  onClose,
}: {
  itemTitle: string;
  itemContext: string;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: `Hi! I'm Sagnik's specialized AI assistant for "${itemTitle}". Ask me ANYTHING and EVERYTHING about this project or post—architecture, memory allocation, code snippets, dependencies, or features!`,
    },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Focus trap: Tab/Shift+Tab stays inside the dialog
  const handleTrapFocus = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = dialog.querySelectorAll<HTMLElement>(
        'button, input, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [],
  );

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;

    const userText = input.trim();
    setInput("");
    const newHistory = [...messages, { sender: "user" as const, text: userText }];
    setMessages(newHistory);
    setIsThinking(true);

    try {
      const reply = await askProjectAI({
        itemTitle,
        itemContext,
        userQuestion: userText,
        history: messages,
      });

      setMessages((prev) => [...prev, { sender: "ai", text: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: `Regarding "${itemTitle}":\n\n${itemContext.slice(0, 300)}...`,
        },
      ]);
    } finally {
      setIsThinking(false);
      inputRef.current?.focus();
    }
  };


  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm animate-backdrop-in"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Ask AI about ${itemTitle}`}
          onKeyDown={handleTrapFocus}
          className="w-full max-w-lg border border-border-strong bg-card p-0 shadow-2xl animate-modal-in"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-card px-5 py-3.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-foreground animate-pulse" />
              <h3 className="font-mono text-sm font-bold">Ask AI — {itemTitle}</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="snap-transition border border-border p-1 hover:border-border-strong"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex h-80 flex-col gap-3 overflow-y-auto p-5 font-mono text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-2.5 ${m.sender === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center border border-border ${
                    m.sender === "user" ? "bg-foreground text-background" : "bg-card text-foreground"
                  }`}
                >
                  {m.sender === "user" ? <User className="h-3 w-3" /> : <Bot className="h-3 w-3" />}
                </div>
                <div
                  className={`max-w-[85%] border px-3 py-2 leading-relaxed ${
                    m.sender === "user"
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card text-foreground"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Bot className="h-3 w-3 animate-spin" />
                <span>AI is formulating response...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Form Input */}
          <form onSubmit={handleSend} className="flex border-t border-border bg-card p-3">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask about ${itemTitle}...`}
              className="flex-1 border border-border bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
            />
            <button
              type="submit"
              disabled={isThinking || !input.trim()}
              className="snap-transition ml-2 border border-foreground bg-foreground px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-background hover:bg-background hover:text-foreground disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

