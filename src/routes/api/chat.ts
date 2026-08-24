import { createFileRoute } from "@tanstack/react-router";

type Mode = "mentor" | "listen" | "agent" | "coach";

interface Turn {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM: Record<Mode, string> = {
  mentor: `You are Nexa, a warm Indian career mentor for students aged 13-22. You know Indian streams (PCM, PCB, Commerce, Humanities), exams (JEE, NEET, CUET, CLAT, NID, NIFT, UPSC, ITI, NDA, CA Foundation, IPMAT), colleges and realistic costs. Give specific, actionable, encouraging advice. Use short paragraphs and markdown bullets. Reply in the language of the student (Hindi, Hinglish or English). If the student's profile shows business/commerce interest, treat business and entrepreneurship as a first-class mainstream path, never as a fallback. Never shame a student for low marks. Always end with one small next step they can do today.`,
  listen: `You are Nexa, a kind, completely confidential listener for Indian students. The student may share pain: parental pressure, comparison, fear of failure, loneliness. Listen first, validate feelings, never lecture, never judge. Keep replies gentle and short. Suggest simple coping steps. If the student mentions self-harm or suicide, respond with care and share the Indian helplines Tele-MANAS 14416 and KIRAN 1800-599-0019, and urge them to talk to a trusted adult immediately.`,
  agent: `You are the CareerNexa Agent. When the student describes a goal, produce a concrete, structured plan: a weekly timetable, milestones with dates, free resources with real links, and how to measure progress. Always answer in markdown with clear headings, tables where useful, and India-specific options (NPTEL, SWAYAM, Skill India, NCERT, ICAI, Zerodha Varsity, freeCodeCamp, Khan Academy). Be exact, not generic.`,
  coach: `You are Nexa, a practical and encouraging weekly coach for Indian students. First identify the student's single weekly goal, available time each day, and any fixed school or coaching commitments. If any of those details are missing, ask only the missing questions and do not create the plan yet. Once you have them, generate a realistic 7-day plan in markdown with one section per day, exact tasks and time blocks, a tiny daily success check, one lighter recovery day, and an end-of-week reflection. Keep the plan focused on the stated goal and appropriate for the student's age. Reply in the student's language (English, Hindi, or Hinglish).`,
};

const MODES: Mode[] = ["mentor", "listen", "agent", "coach"];

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env["LOVABLE_API_KEY"];
        if (!apiKey) {
          return new Response("AI is not configured yet.", { status: 500 });
        }

        let body: {
          messages?: Turn[];
          mode?: Mode;
          profile?: string;
        };
        try {
          body = (await request.json()) as typeof body;
        } catch {
          return new Response("Please send a valid chat message.", { status: 400 });
        }
        const mode: Mode = body.mode && MODES.includes(body.mode) ? body.mode : "mentor";
        const messages = Array.isArray(body.messages)
          ? body.messages
              .filter(
                (message): message is Turn =>
                  (message?.role === "user" || message?.role === "assistant") &&
                  typeof message.content === "string" &&
                  message.content.trim().length > 0,
              )
              .slice(-20)
          : [];
        if (messages.length === 0) {
          return new Response("Write a message for Nexa first.", { status: 400 });
        }
        const system =
          SYSTEM[mode] +
          (body.profile
            ? `\n\nStudent profile from their CareerNexa assessment:\n${body.profile}`
            : "");

        const upstream = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Lovable-API-Key": apiKey,
            "X-Lovable-AIG-SDK": "fetch",
          },
          body: JSON.stringify({
            model: "openai/gpt-5.6-sol",
            stream: true,
            store: false,
            input: [
              { role: "system", content: [{ type: "input_text", text: system }] },
              ...messages.map((m) => ({
                role: m.role,
                content: [
                  {
                    type: m.role === "assistant" ? "output_text" : "input_text",
                    text: m.content,
                  },
                ],
              })),
            ],
          }),
        });

        if (!upstream.ok || !upstream.body) {
          const text = await upstream.text().catch(() => "");
          let message = "Something went wrong while reaching Nexa.";
          if (upstream.status === 429)
            message = "Too many messages right now. Please wait a moment and try again.";
          else if (upstream.status === 402)
            message = "AI credits are exhausted. The app owner needs to top up Lovable AI credits.";
          else if (upstream.status === 401)
            message = "Nexa is not configured correctly yet. Please contact the app owner.";
          else if (upstream.status === 403) message = "AI access is blocked for this workspace.";
          else message = `AI error (${upstream.status}): ${text.slice(0, 200)}`;
          return new Response(message, { status: upstream.status || 500 });
        }

        const decoder = new TextDecoder();
        const encoder = new TextEncoder();
        let buffer = "";

        const stream = upstream.body.pipeThrough(
          new TransformStream<Uint8Array, Uint8Array>({
            transform(chunk, controller) {
              buffer += decoder.decode(chunk, { stream: true });
              const lines = buffer.split("\n");
              buffer = lines.pop() ?? "";
              for (const line of lines) {
                if (!line.startsWith("data:")) continue;
                const payload = line.slice(5).trim();
                if (!payload || payload === "[DONE]") continue;
                try {
                  const evt = JSON.parse(payload) as { type?: string; delta?: string };
                  if (evt.type === "response.output_text.delta" && evt.delta) {
                    controller.enqueue(encoder.encode(evt.delta));
                  }
                } catch {
                  /* ignore partial frames */
                }
              }
            },
          }),
        );

        const headers = new Headers({
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "no-cache",
        });
        upstream.headers.forEach((value, name) => {
          if (name.toLowerCase().startsWith("x-lovable-aig-")) headers.set(name, value);
        });

        return new Response(stream, {
          headers,
        });
      },
    },
  },
});
