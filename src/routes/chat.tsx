import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Send, Lock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { STREAMS, loadResult } from "@/lib/assessment";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "Nexs — your private AI career mentor | Career Nexs" },
      {
        name: "description",
        content:
          "Talk to Nexs: a career mentor, a confidential listener for your worries, or an AI agent that builds your study plan.",
      },
      { property: "og:title", content: "Nexs — your private AI career mentor | Career Nexs" },
      {
        property: "og:description",
        content: "Career guidance, emotional support and AI-built study plans for students.",
      },
      { property: "og:url", content: "https://careernexs.lovable.app/chat" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://careernexs.lovable.app/chat" }],
  }),
  staticData: { sitemap: true },
  component: Chat,
});

type Mode = "mentor" | "listen" | "agent" | "coach";

const MODES: { key: Mode; label: string; hint: string; opener: string }[] = [
  {
    key: "mentor",
    label: "Career mentor",
    hint: "Streams, exams, colleges, careers",
    opener:
      "Hi, I'm **Nexs**. Ask me anything about streams, exams, colleges or careers — in English, हिंदी or Hinglish. What's on your mind?",
  },
  {
    key: "listen",
    label: "Just listen to me",
    hint: "Private. No judgement. No advice unless you want it.",
    opener:
      "I'm here, and this stays between us. Tell me whatever is sitting heavy on your heart today. 🌱",
  },
  {
    key: "agent",
    label: "AI planning agent",
    hint: "Give a goal, get a full plan",
    opener:
      "Tell me your goal (e.g. *crack NEET 2028* or *become a UI designer in 1 year*) and I'll build you a timetable, milestones and free resources.",
  },
  {
    key: "coach",
    label: "7-day coach",
    hint: "Choose one weekly goal and turn it into daily steps",
    opener:
      "Let's make this week count. What is the **one goal** you want to complete in the next 7 days?",
  },
];

const SUGGESTIONS: Record<Mode, string[]> = {
  mentor: [
    "I love business — which stream should I take after Class 10?",
    "How do I become an entrepreneur while studying?",
    "Is Commerce with Maths better than PCM for me?",
    "Which exams should I prepare for this year?",
  ],
  listen: [
    "My parents compare me with others",
    "I am scared of failing my exams",
    "I feel lost about my future",
  ],
  agent: [
    "Build me a 6-month plan to start a small business",
    "Make a weekly timetable for CA Foundation",
    "Plan my Class 11 studies with 3 hours a day",
  ],
  coach: [
    "I want to finish two Maths chapters this week",
    "Help me validate my small business idea in 7 days",
    "I want to study consistently for one hour every day",
  ],
};

interface Msg {
  role: "user" | "assistant";
  content: string;
}

function Chat() {
  const [mode, setMode] = useState<Mode>("mentor");
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: MODES[0]!.opener },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<string | undefined>();
  const endRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const r = loadResult();
    if (r) {
      setProfile(
        `Name: ${r.name}. Stage: ${r.grade}. Top stream: ${STREAMS[r.top].name}. Second: ${STREAMS[r.second].name}. Dream: ${r.dream || "not stated"}. Loves: ${r.loves || "not stated"}. Struggles: ${r.struggles || "not stated"}.`,
      );
    }
  }, []);

  // Stop any in-flight stream when the student leaves the page.
  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const switchMode = (m: Mode) => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
    setMode(m);
    setError(null);
    const selected = MODES.find((x) => x.key === m);
    setMessages([{ role: "assistant", content: selected?.opener ?? MODES[0]?.opener ?? "Hi!" }]);
  };

  const send = async (preset?: string) => {
    const text = (preset ?? input).trim();
    if (!text || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    setError(null);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m.content), mode, profile }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        setError((await res.text()) || "Could not reach Nexs. Please try again.");
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      setMessages([...next, { role: "assistant", content: "" }]);
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([...next, { role: "assistant", content: acc }]);
      }
      if (!acc.trim()) {
        setMessages([
          ...next,
          { role: "assistant", content: "I'm here — could you say that once more?" },
        ]);
      }
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return;
      setError("Could not reach Nexs. Please check your connection and try again.");
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex max-w-3xl flex-col px-4 py-8">
      <h1 className="text-3xl font-bold sm:text-4xl">Nexs</h1>
      <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Lock className="size-3.5" /> Private by design — Career Nexs does not save your chat
        history.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {MODES.map((m) => (
          <Button
            key={m.key}
            type="button"
            size="sm"
            variant={mode === m.key ? "default" : "outline"}
            onClick={() => switchMode(m.key)}
            className="rounded-full"
          >
            {m.label}
          </Button>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {MODES.find((m) => m.key === mode)?.hint}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {SUGGESTIONS[mode].map((s) => (
          <Button
            key={s}
            type="button"
            size="sm"
            variant="outline"
            onClick={() => void send(s)}
            disabled={loading}
            className="h-auto whitespace-normal rounded-full py-1.5 text-left text-xs text-muted-foreground"
          >
            {s}
          </Button>
        ))}
      </div>

      <div className="glass-card mt-5 flex min-h-[55vh] flex-col gap-4 rounded-3xl p-4 sm:p-6">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              m.role === "user"
                ? "self-end bg-primary text-primary-foreground"
                : "self-start bg-secondary text-secondary-foreground"
            }`}
          >
            <div className="prose prose-sm max-w-none prose-headings:mt-3 prose-headings:text-current prose-p:my-1.5 prose-strong:text-current prose-li:my-0.5 prose-a:text-current">
              <ReactMarkdown>{m.content}</ReactMarkdown>
            </div>
          </div>
        ))}
        {loading && (
          <div className="self-start rounded-2xl bg-secondary px-4 py-3 text-sm text-muted-foreground">
            <Loader2 className="inline size-4 animate-spin" /> Nexs is thinking…
          </div>
        )}
        {error && (
          <div className="self-start rounded-2xl border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive-foreground">
            {error}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="mt-4 flex items-end gap-2">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
          placeholder="Type here… (Shift + Enter for a new line)"
          className="min-h-[52px] resize-none rounded-2xl"
        />
        <Button
          size="lg"
          className="h-[52px] rounded-2xl"
          onClick={() => void send()}
          disabled={loading || !input.trim()}
        >
          <Send className="size-4" />
        </Button>
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        If you ever feel unsafe or hopeless, please call Tele-MANAS 14416 (free, 24×7) and talk to
        an adult you trust. You matter.
      </p>
    </main>
  );
}
