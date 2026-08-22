export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequest {
  messages: ChatTurn[];
  mode: "mentor" | "listen" | "agent";
  profile?: string;
}

const SYSTEM: Record<ChatRequest["mode"], string> = {
  mentor: `You are Nexa, a warm Indian career mentor for students aged 13-22. You know Indian streams (PCM, PCB, Commerce, Humanities), exams (JEE, NEET, CUET, CLAT, NID, NIFT, UPSC, ITI, NDA), colleges and realistic costs. Give specific, actionable, encouraging advice. Use short paragraphs and markdown bullets. Reply in the language of the student (Hindi, Hinglish or English). Never shame a student for low marks. Always end with one small next step they can do today.`,
  listen: `You are Nexa, a kind, completely confidential listener for Indian students. The student may share pain: parental pressure, comparison, fear of failure, loneliness. Listen first, validate feelings, never lecture, never judge, never share their words with anyone. Keep replies gentle and short. Suggest simple coping steps. If the student mentions self-harm or suicide, respond with care and share the Indian helpline Tele-MANAS 14416 and KIRAN 1800-599-0019, and urge them to talk to a trusted adult immediately.`,
  agent: `You are the CareerNexa Agent. When the student describes a goal, you produce a concrete, structured plan: a weekly timetable, milestones with dates, free resources with real links, and how to measure progress. Always answer in markdown with clear headings, tables where useful, and India-specific options (NPTEL, SWAYAM, Skill India, NCERT, freeCodeCamp, Khan Academy). Be exact, not generic.`,
};

export async function runChat({ messages, mode, profile }: ChatRequest) {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) {
    return { error: "AI is not configured yet. Please try again later.", status: 500 as const };
  }

  const system =
    SYSTEM[mode] +
    (profile ? `\n\nStudent profile from their CareerNexa assessment:\n${profile}` : "");

  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "google/gemini-2.5-flash",
      messages: [{ role: "system", content: system }, ...messages.slice(-20)],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    let message = "Something went wrong while reaching Nexa.";
    if (res.status === 429) message = "Too many messages right now. Please wait a moment and try again.";
    else if (res.status === 402) message = "AI credits are exhausted. The app owner needs to top up Lovable AI credits.";
    else if (res.status === 403) message = "AI access is blocked for this workspace.";
    else message = `AI error (${res.status}): ${text.slice(0, 200)}`;
    return { error: message, status: res.status };
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  return { reply: data.choices?.[0]?.message?.content ?? "" };
}
