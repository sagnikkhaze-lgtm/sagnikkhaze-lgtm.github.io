import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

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
  const systemInstruction = `You are a specialized AI assistant for Sagnik Nag's portfolio project / blog post titled "${itemTitle}".
Your job is to answer ANY and EVERYTHING the user asks about this project or post clearly, accurately, and concisely.

Here is the authoritative context and documentation for "${itemTitle}":
---
${itemContext}
---

Rules:
- Give direct, helpful, and insightful technical answers.
- Explain code, architecture, usage, memory rules, or features when asked.
- Keep responses friendly, structured, and easy to read.`;

  if (ai) {
    try {
      const contents = [
        ...history.map((h) => ({
          role: h.sender === "user" ? "user" : "model",
          parts: [{ text: h.text }],
        })),
        {
          role: "user",
          parts: [{ text: userQuestion }],
        },
      ];

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.4,
          maxOutputTokens: 600,
        },
      });

      if (response.text) {
        return response.text;
      }
    } catch (err) {
      console.warn("Gemini API call warning:", err);
    }
  }

  // Smart fallback using context extraction when API key is pending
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

export interface PortfolioChatResponse {
  response: string;
  sources: Array<{ type: "repo" | "blog" | "c-program"; title: string; url: string }>;
}

export async function askPortfolioAI({
  userQuestion,
  context,
  history = [],
}: {
  userQuestion: string;
  context: string;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
}): Promise<PortfolioChatResponse> {
  const systemInstruction = `You are Sagnik Nag's AI portfolio assistant. You have full context of his work.

${context}

RULES:
- Answer questions about Sagnik's repos, blog posts, C programs, skills, and background
- Be concise, technical, and personable — like Sagnik would answer
- Reference specific repos, blog posts, or C programs by name
- If asked about something not in context, say you don't have that info
- Offer to open relevant GitHub links when appropriate
- Keep responses under 200 words unless asked for detail
- Use code blocks for technical examples
- Return a JSON object with "response" (string) and "sources" (array of {type, title, url})`;

  const lower = userQuestion.toLowerCase();
  const sources: Array<{ type: "repo" | "blog" | "c-program"; title: string; url: string }> = [];

  // Determine relevant sources based on question
  if (lower.includes("repo") || lower.includes("project") || lower.includes("github") || lower.includes("code")) {
    // Add repo sources - will be populated from context
  }
  if (lower.includes("blog") || lower.includes("post") || lower.includes("article") || lower.includes("write")) {
    // Add blog sources
  }
  if (lower.includes("c program") || lower.includes("c fundamentals") || lower.includes("playground") || lower.includes("run")) {
    // Add C program sources
  }

  if (ai) {
    try {
      const contents = [
        ...history.slice(-6).map((h) => ({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content }],
        })),
        {
          role: "user",
          parts: [{ text: userQuestion }],
        },
      ];

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.3,
          maxOutputTokens: 800,
          responseMimeType: "application/json",
        },
      });

      if (response.text) {
        try {
          const parsed = JSON.parse(response.text);
          return {
            response: parsed.response || response.text,
            sources: parsed.sources || [],
          };
        } catch {
          return { response: response.text, sources: [] };
        }
      }
    } catch (err) {
      console.warn("Gemini API call warning:", err);
    }
  }

  // Fallback responses
  let fallbackResponse = "";

  if (lower.includes("c program") || lower.includes("run") || lower.includes("playground")) {
    fallbackResponse = `You can run **5 C programs interactively** in the browser at the [C Fundamentals](/c-fundamentals) page:

• **guess_game.c** — Trivia quiz with input validation
• **random_funct.c** — Number guessing game (50-100)
• **madlibs.c** — Interactive story generator
• **calculator.c** — Chained CLI calculator
• **mallocfunct.c** — Dynamic memory allocation demo

Each shows the source, key concepts, and exact compile command. No setup required — just click "Run" and it executes in a simulated terminal.`;
    sources.push({ type: "repo", title: "C Practice Fundamentals", url: "https://github.com/sagnikkhaze-lgtm/C-practice-fundamentals" });
  } else if (lower.includes("genai") || lower.includes("ai") || lower.includes("langchain") || lower.includes("llm")) {
    fallbackResponse = `My **Featured Software Projects** repo has applied GenAI tools:

**Tech Jargon Explainer** — LangChain + Gradio + GPT-4o-mini
- Translates dev jargon (Kubernetes, Vector DBs, Webhooks) into plain English analogies under 30 words
- Few-shot prompt engineering with structured output
- Runs as a Gradio web interface

More flagship projects added as they reach production quality.`;
    sources.push({ type: "repo", title: "Featured Software Projects", url: "https://github.com/sagnikkhaze-lgtm/featured-software-projects" });
  } else if (lower.includes("blog") || lower.includes("post") || lower.includes("read")) {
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
**Systems:** Linux/macOS, Git, Firebase/Firestore
**Currently Learning:** Rust, eBPF, Compiler design`;
  } else if (lower.includes("who") || lower.includes("about") || lower.includes("sagnik")) {
    fallbackResponse = `I'm **Sagnik Nag**, a software developer at **St. Xavier's College, Kolkata**.

My work spans:
- **Systems programming** — C: pointers, memory, file I/O, structs
- **Applied AI** — Python: LangChain, Gradio, OpenAI APIs
- **Web** — React, TanStack Router, Tailwind, Firebase

Every repo ships with docs, tests, and locked deps. All MIT licensed.

📧 ${"sagnikk.haze@gmail.com"} | 🐙 github.com/sagnikkhaze-lgtm`;
  } else {
    fallbackResponse = `I can help with questions about:
- **C programs** — 16 programs, 5 runnable in-browser
- **GenAI projects** — LangChain, Gradio, prompt engineering
- **Blog posts** — Systems, AI, web architecture
- **Tech stack** — C, Python, Java, React, Firebase

What would you like to know?`;
  }

  return { response: fallbackResponse, sources };
}
