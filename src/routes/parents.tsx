import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadHtml, printHtml } from "@/lib/report";

export const Route = createFileRoute("/parents")({
  head: () => ({
    meta: [
      { title: "Parent guide (English & हिन्दी) | Career Nexs" },
      {
        name: "description",
        content:
          "A bilingual guide for Indian parents: how to support your child's stream and career choice without pressure. Free to read and download.",
      },
      { property: "og:title", content: "Parent guide (English & हिन्दी) | Career Nexs" },
      {
        property: "og:description",
        content: "How to support your child's career choice without pressure.",
      },
      { property: "og:url", content: "https://careernexs.lovable.app/parents" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://careernexs.lovable.app/parents" }],
  }),
  staticData: { sitemap: true },
  component: Parents,
});

type Lang = "en" | "hi";

const GUIDE: Record<
  Lang,
  { title: string; intro: string; sections: { h: string; p: string[] }[] }
> = {
  en: {
    title: "A guide for parents",
    intro:
      "You want the best for your child. This guide is not against your experience — it adds to it. Careers in India have changed faster in the last ten years than in the previous fifty.",
    sections: [
      {
        h: "1. Interest is not the opposite of stability",
        p: [
          "A student who enjoys their subject studies longer, gives more attempts and gives up less.",
          "The safest career today is the one your child can practise for twenty years without burning out.",
          "Design, data, sports science, hospitality, law and skilled trades all now pay well in India.",
        ],
      },
      {
        h: "2. Ask better questions",
        p: [
          "Instead of 'how many marks?', try 'what did you understand today that you didn't yesterday?'",
          "Instead of 'what will you become?', try 'what problem would you like to solve for people?'",
          "Instead of 'look at Sharma ji's son', try 'what do you need from me this month?'",
        ],
      },
      {
        h: "3. Money should not decide the dream",
        p: [
          "Free platforms — SWAYAM, NPTEL, NCERT, Skill India, Khan Academy, freeCodeCamp — teach the same content as expensive coaching.",
          "The National Scholarship Portal and Buddy4Study list scholarships for almost every category and income level.",
          "One good laptop or one certified course is often a bigger investment than a year of tuition.",
        ],
      },
      {
        h: "4. Protect their mind",
        p: [
          "Exam stress is real. Sleep, food and one hour of freedom every day improve marks, not reduce them.",
          "If your child withdraws, stops eating, or says they feel worthless, treat it as seriously as fever.",
          "Free national helplines: Tele-MANAS 14416 and KIRAN 1800-599-0019, 24×7, in many Indian languages.",
        ],
      },
      {
        h: "5. Your role in one line",
        p: [
          "Be the safety net, not the ceiling. Your child will fly much higher when falling is not fatal.",
        ],
      },
    ],
  },
  hi: {
    title: "अभिभावकों के लिए मार्गदर्शिका",
    intro:
      "आप अपने बच्चे के लिए सबसे अच्छा चाहते हैं। यह मार्गदर्शिका आपके अनुभव के विरुद्ध नहीं है — यह उसमें कुछ जोड़ती है। पिछले दस वर्षों में भारत में करियर पिछले पचास वर्षों से भी तेज़ी से बदले हैं।",
    sections: [
      {
        h: "1. रुचि और स्थिरता एक-दूसरे के विरोधी नहीं हैं",
        p: [
          "जिस विषय में बच्चे को आनंद आता है, वह उसे अधिक देर तक पढ़ता है और जल्दी हार नहीं मानता।",
          "आज सबसे सुरक्षित करियर वही है जिसे आपका बच्चा बीस साल तक बिना थके कर सके।",
          "डिज़ाइन, डेटा, स्पोर्ट्स साइंस, हॉस्पिटैलिटी, कानून और कुशल ट्रेड — सभी में अब भारत में अच्छी कमाई है।",
        ],
      },
      {
        h: "2. बेहतर सवाल पूछें",
        p: [
          "'कितने नंबर आए?' की जगह पूछें — 'आज ऐसा क्या समझ आया जो कल नहीं आया था?'",
          "'क्या बनोगे?' की जगह पूछें — 'तुम लोगों की कौन-सी समस्या हल करना चाहोगे?'",
          "'शर्मा जी के बेटे को देखो' की जगह पूछें — 'इस महीने मुझसे तुम्हें क्या चाहिए?'",
        ],
      },
      {
        h: "3. पैसा सपना तय न करे",
        p: [
          "SWAYAM, NPTEL, NCERT, Skill India, Khan Academy, freeCodeCamp — ये मुफ़्त मंच वही सिखाते हैं जो महँगी कोचिंग सिखाती है।",
          "National Scholarship Portal और Buddy4Study पर लगभग हर वर्ग और आय के लिए छात्रवृत्तियाँ उपलब्ध हैं।",
          "एक अच्छा लैपटॉप या एक प्रमाणित कोर्स अक्सर पूरे साल की ट्यूशन से बड़ा निवेश होता है।",
        ],
      },
      {
        h: "4. उनके मन की रक्षा करें",
        p: [
          "परीक्षा का तनाव असली है। नींद, भोजन और रोज़ एक घंटे की आज़ादी नंबर घटाते नहीं, बढ़ाते हैं।",
          "अगर बच्चा चुप हो जाए, खाना छोड़ दे, या खुद को बेकार कहे — इसे बुख़ार जितनी गंभीरता से लें।",
          "मुफ़्त राष्ट्रीय हेल्पलाइन: Tele-MANAS 14416 और KIRAN 1800-599-0019, 24×7, कई भारतीय भाषाओं में।",
        ],
      },
      {
        h: "5. आपकी भूमिका एक पंक्ति में",
        p: ["छत मत बनिए, सुरक्षा जाल बनिए। जब गिरना घातक न हो, तभी बच्चा ऊँचा उड़ता है।"],
      },
    ],
  },
};

function guideHtml(lang: Lang) {
  const g = GUIDE[lang];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${g.title} — Career Nexs</title>
<style>body{font-family:Georgia,serif;max-width:780px;margin:40px auto;padding:0 24px;line-height:1.7;color:#13251a}
h1{color:#14532d}h2{color:#166534;margin-top:28px}</style></head><body>
<h1>${g.title}</h1><p><em>${g.intro}</em></p>
${g.sections.map((s) => `<h2>${s.h}</h2><ul>${s.p.map((x) => `<li>${x}</li>`).join("")}</ul>`).join("")}
<p><small>Career Nexs — support, not pressure.</small></p></body></html>`;
}

function Parents() {
  const [lang, setLang] = useState<Lang>("en");
  const g = GUIDE[lang];

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold sm:text-4xl">{g.title}</h1>
        <div className="flex gap-2">
          {(["en", "hi"] as Lang[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                lang === l
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {l === "en" ? "English" : "हिन्दी"}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-lg text-muted-foreground">{g.intro}</p>

      <div className="mt-8 grid gap-5">
        {g.sections.map((s) => (
          <section key={s.h} className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-primary">{s.h}</h2>
            <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-muted-foreground">
              {s.p.map((p) => (
                <li key={p}>— {p}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="no-print mt-8 flex flex-wrap gap-3">
        <Button
          className="rounded-full"
          onClick={() => downloadHtml(`CareerNexs-Parent-Guide-${lang}.html`, guideHtml(lang))}
        >
          <Download className="mr-1.5 size-4" /> Download guide
        </Button>
        <Button
          variant="secondary"
          className="rounded-full"
          onClick={() => printHtml(guideHtml(lang))}
        >
          <Printer className="mr-1.5 size-4" /> Save as PDF
        </Button>
      </div>
    </main>
  );
}
