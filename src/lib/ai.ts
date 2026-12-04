export interface PortfolioChatResponse {
  response: string;
  sources: Array<{ type: "repo" | "blog" | "c-program"; title: string; url: string }>;
}

export async function askPortfolioAI({
  userQuestion,
  history = [],
}: {
  userQuestion: string;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
}): Promise<PortfolioChatResponse> {
  const lower = userQuestion.toLowerCase();
  const sources: Array<{ type: "repo" | "blog" | "c-program"; title: string; url: string }> = [];

  // Fallback responses based on keywords
  let fallbackResponse = "";

  if (lower.includes("c program") || lower.includes("run") || lower.includes("playground") || lower.includes("c fundamental")) {
    fallbackResponse = `You can run **5 C programs interactively** in the browser at the [C Fundamentals](/c-fundamentals) page:

• **guess_game.c** — Trivia quiz with input validation
• **random_funct.c** — Number guessing game (50-100)
• **madlibs.c** — Interactive story generator
• **calculator.c** — Chained CLI calculator
• **mallocfunct.c** — Dynamic memory allocation demo

Each shows the source, key concepts, and exact compile command. No setup required — just click "Run" and it executes in a simulated terminal.`;
    sources.push({ type: "repo", title: "C Practice Fundamentals", url: "https://github.com/sagnikkhaze-lgtm/C-practice-fundamentals" });
  } else if (lower.includes("genai") || lower.includes("ai") || lower.includes("langchain") || lower.includes("llm") || lower.includes("gpt")) {
    fallbackResponse = `My **Featured Software Projects** repo has applied GenAI tools:

**Tech Jargon Explainer** — LangChain + Gradio + GPT-4o-mini
- Translates dev jargon (Kubernetes, Vector DBs, Webhooks) into plain English analogies under 30 words
- Few-shot prompt engineering with structured output
- Runs as a Gradio web interface

More flagship projects added as they reach production quality.`;
    sources.push({ type: "repo", title: "Featured Software Projects", url: "https://github.com/sagnikkhaze-lgtm/featured-software-projects" });
  } else if (lower.includes("blog") || lower.includes("post") || lower.includes("read") || lower.includes("write")) {
    fallbackResponse = `I've written **3 technical blog posts** so far:

1. **Practical C: Heap Allocations & Terminal Buffers** — Safe malloc patterns, fgets newline handling
2. **Building the Tech Jargon Explainer** — LangChain prompt engineering, Gradio UI, API key security
3. **Neobrutalist SPA with Vite & Firestore** — TanStack Router, atomic likes, GitHub Pages deployment

All posts are in the [Blog](/blog) section with full code examples.`;
    sources.push({ type: "blog", title: "Blog Posts", url: "https://github.com/sagnikkhaze-lgtm/sagnikkhaze-lgtm/tree/main/blog" });
  } else if (lower.includes("stack") || lower.includes("skill") || lower.includes("language") || lower.includes("tool")) {
    fallbackResponse = `**Core Stack:** C, Python, Java, HTML/CSS
**Tools:** VS Code, PyCharm, IntelliJ IDEA, Clang/GCC
**AI/ML:** LangChain, OpenAI API, Gradio, python-dotenv
**Systems:** Linux/macOS, Git
**Currently Learning:** Rust, eBPF, Compiler design`;
  } else if (lower.includes("who") || lower.includes("about") || lower.includes("sagnik")) {
    fallbackResponse = `I'm **Sagnik Nag**, a software developer at **St. Xavier's College, Kolkata**.

My work spans:
- **Systems programming** — C: pointers, memory, file I/O, structs
- **Applied AI** — Python: LangChain, Gradio, OpenAI APIs
- **Web** — React, TanStack Router, Tailwind

Every repo ships with docs, tests, and locked deps. All MIT licensed.

📧 sagnikk.haze@gmail.com | 🐙 github.com/sagnikkhaze-lgtm`;
  } else {
    fallbackResponse = `I can help with questions about:
- **C programs** — 16 programs, 5 runnable in-browser
- **GenAI projects** — LangChain, Gradio, prompt engineering
- **Blog posts** — Systems, AI, web architecture
- **Tech stack** — C, Python, Java, React

What would you like to know?`;
  }

  return { response: fallbackResponse, sources };
}

// Legacy function for project-specific AI (used in AskAIDialog)
export async function askProjectAI({
  itemTitle,
  itemContext,
  userQuestion,
  history = [],
}: {
  itemTitle: string;
  itemContext: string;
  userQuestion: string;
  history?: Array<{ sender: "user" | "ai"; text: string }>;
}): Promise<string> {
  const lower = userQuestion.toLowerCase();

  if (lower.includes("how") || lower.includes("work") || lower.includes("explain")) {
    return `Here is how "${itemTitle}" works based on its technical blueprint:\n\n${itemContext.slice(0, 350)}...`;
  } else if (lower.includes("stack") || lower.includes("language") || lower.includes("built")) {
    return `"${itemTitle}" is built with clean architecture and strict developer standards:\n\n${itemContext.slice(0, 300)}`;
  } else if (lower.includes("install") || lower.includes("run") || lower.includes("use")) {
    return `To run or use "${itemTitle}":\n\n\`\`\`sh\ngit clone https://github.com/sagnikkhaze-lgtm/${itemTitle.toLowerCase().replace(/\s+/g, "-")}\n\`\`\`\n\n${itemContext.slice(0, 250)}`;
  }

  return `Regarding "${itemTitle}":\n\n${itemContext.slice(0, 400)}...\n\nAsk me anything else about this project's code, structure, or implementation!`;
}