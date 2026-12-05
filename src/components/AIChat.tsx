import { useState, useRef, useEffect, useCallback } from "react";
import { X, Send, Loader2, Sparkles, MessageSquare, Copy, Check } from "lucide-react";
import { GlassCard, GlassButton, Glass } from "@/components/ui/glass";
import { useLiveRepos } from "@/lib/useGithub";
import { useBlogPosts } from "@/lib/useGithub";
import { cPrograms } from "@/data/cPrograms";
import { site } from "@/lib/site";
import { askPortfolioAI } from "@/lib/ai";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface Source {
  type: "repo" | "blog" | "c-program";
  title: string;
  url: string;
}

/*  */
export function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sources, setSources] = useState<Source[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { repos } = useLiveRepos();
  const { posts } = useBlogPosts();

  // Build context from portfolio data
  const context = useCallback(() => {
    const repoContext = repos.slice(0, 8).map((r) => 
      `REPO: ${r.title} (${r.language}) - ${r.description}. Key concepts: ${r.readme.slice(0, 300)}`
    ).join("\n\n");

    const blogContext = posts.slice(0, 4).map((p) =>
      `BLOG: ${p.title} - ${p.excerpt}`
    ).join("\n\n");

    const cContext = cPrograms.slice(0, 6).map((c) =>
      `C_PROGRAM: ${c.name} - ${c.description}`
    ).join("\n\n");

    return `You are Sagnik Nag's AI portfolio assistant. You have access to his actual work:

PORTFOLIO OWNER: ${site.name} (${site.role})
COLLEGE: ${site.college}
EMAIL: ${site.email}
GITHUB: ${site.github}

REPOSITORIES:
${repoContext}

BLOG POSTS:
${blogContext}

C PROGRAMS:
${cContext}

INSTRUCTIONS:
- Answer questions about Sagnik's work, skills, projects, and blog posts
- Be concise, technical, and personable — like Sagnik would answer
- Reference specific repos, blog posts, or C programs by name
- If asked about something not in context, say you don't have that info
- Offer to open relevant GitHub links when appropriate
- Keep responses under 200 words unless asked for detail
- Use code blocks for technical examples`;
  }, [repos, posts]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setIsLoading(true);

    const newMessages = [
      ...messages,
      { role: "user" as const, content: userMessage, timestamp: new Date() },
    ];
    setMessages(newMessages);

    try {
      const result = await askPortfolioAI({
        userMessage,
        context: context(),
        history: messages.slice(-6).map((m) => ({
          role: m.role,
          content: m.content,
        })),
      });

      setMessages((prev) => [
        ...prev,
        { role: "assistant" as const, content: result.response, timestamp: new Date() },
      ]);
      setSources(result.sources);
    } catch (error) {
      console.error("AI Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant" as const,
          content: "Something went wrong. Try asking about my repos, C programs, or blog posts!",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedPrompts = [
    "What C programs can I run in the browser?",
    "Tell me about your GenAI projects",
    "Which blog post should I read first?",
    "What's your tech stack?",
    "How does the C playground work?",
  ];

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 glass-strong p-4 shadow-lg hover:shadow-xl transition-shadow"
        aria-label="Open AI chat"
      >
        <Sparkles className="h-6 w-6 text-brand" aria-hidden="true" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end p-4 md:p-6">
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm animate-fade-in"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-md md:max-w-lg h-[60vh] md:h-[70vh] flex flex-col animate-slide-up">
        {/* Header */}
        <GlassCard className="flex items-center justify-between p-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-brand/10 text-brand">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-bold">Ask Sagnik</p>
              <p className="text-xs text-muted-foreground">AI portfolio assistant</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="btn-ghost p-2"
            aria-label="Close chat"
          >
            <X className="h-4 w-4" />
          </button>
        </GlassCard>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4" role="log" aria-live="polite">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground py-8">
              <MessageSquare className="h-10 w-10 mx-auto mb-3 opacity-50" aria-hidden="true" />
              <p className="text-sm mb-4">Ask me about Sagnik's work</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => {
                      setInput(prompt);
                      handleSend(new Event("submit"));
                    }}
                    className="btn-ghost text-xs px-3 py-1.5"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <div key={index} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
              <div
                className={`flex-1 max-w-[80%] ${
                  message.role === "user" ? "text-right" : ""
                }`}
              >
                <GlassCard
                  className={`p-4 ${
                    message.role === "user" ? "bg-brand text-brand-fg" : ""
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p className="text-xs opacity-60 mt-2 text-right">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </GlassCard>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3">
              <div className="flex-1 max-w-[80%]">
                <GlassCard className="p-4">
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-brand" aria-hidden="true" />
                    <span className="text-sm text-muted-foreground">Thinking...</span>
                  </div>
                </GlassCard>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Sources */}
        {sources.length > 0 && (
          <div className="px-4 pb-2 flex-shrink-0">
            <details className="glass-strong p-3 rounded-lg">
              <summary className="flex items-center gap-2 text-sm font-mono text-muted-foreground cursor-pointer">
                <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                Sources ({sources.length})
              </summary>
              <ul className="mt-2 space-y-1 text-xs">
                {sources.map((source, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand/50" aria-hidden="true" />
                    <a href={source.url} target="_blank" rel="noreferrer" className="text-brand hover:underline">
                      {source.title}
                    </a>
                    <span className="text-muted-foreground">({source.type})</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        )}

        {/* Input */}
        <form onSubmit={handleSend} className="p-4 flex-shrink-0">
          <div className="flex gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about repos, C programs, blog posts..."
              className="flex-1 glass resize-none p-3 text-sm min-h-[44px] max-h-32"
              rows={1}
              disabled={isLoading}
              aria-label="Chat input"
            />
            <GlassButton
              type="submit"
              variant="primary"
              disabled={!input.trim() || isLoading}
              size="lg"
              className="h-[44px] flex-shrink-0"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </GlassButton>
          </div>
        </form>
      </div>
    </div>
  );
}