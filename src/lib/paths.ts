import type { StreamKey } from "./assessment";

export type ResourceKind = "Official" | "Course" | "Practice" | "Community" | "Read" | "Mentor";

export interface PathResource {
  name: string;
  url: string;
  type: "Free" | "Paid" | "Freemium";
  kind: ResourceKind;
  note: string;
}

export interface CareerPath {
  id: string;
  name: string;
  hindi: string;
  emoji: string;
  stream: StreamKey;
  /** One honest line about the life this path actually gives. */
  why: string;
  /** Interest-card ids that point straight at this path. */
  interestIds: string[];
  /** Words a student may type in their own words box (English + Hindi). */
  keywords: string[];
  exams: string[];
  subjects: string[];
  milestones: { phase: string; steps: string[] }[];
  resources: PathResource[];
}

const COMMON_PRO: PathResource[] = [
  {
    name: "LinkedIn — follow and message real professionals",
    url: "https://www.linkedin.com",
    type: "Free",
    kind: "Community",
    note: "Search your target job title, follow 20 people doing it, comment weekly, then send one polite question message a week. This is how students get real mentors.",
  },
];

export const PATHS: CareerPath[] = [
  {
    id: "law",
    name: "Law & Advocacy",
    hindi: "कानून और वकालत",
    emoji: "⚖️",
    stream: "humanities",
    why: "You argue, read closely and care about fairness. Law turns that into a profession — courtroom, corporate or policy.",
    interestIds: ["i-law"],
    keywords: [
      "law",
      "lawyer",
      "advocate",
      "judge",
      "court",
      "legal",
      "clat",
      "llb",
      "nlu",
      "justice",
      "constitution",
      "कानून",
      "वकील",
      "जज",
      "अदालत",
    ],
    exams: ["CLAT (UG)", "AILET (NLU Delhi)", "LSAT India", "SLAT", "State judiciary exams later"],
    subjects: ["English", "Political Science", "History", "Economics", "Legal Studies"],
    milestones: [
      {
        phase: "Class 9–10 — build the reading muscle",
        steps: [
          "Read one national newspaper editorial daily (The Hindu / Indian Express) and write 5 lines on it.",
          "Learn the Preamble and Fundamental Rights by heart — they come back at every stage.",
          "Join school debate / MUN; speaking under pressure is 50% of this career.",
        ],
      },
      {
        phase: "Class 11–12 — CLAT preparation",
        steps: [
          "Take Humanities with Political Science; keep English very strong.",
          "Start CLAT prep by Class 11: legal reasoning, logical reasoning, current affairs, comprehension.",
          "Solve 10 years of CLAT past papers; target 5 sectional mocks a month.",
          "Watch live court proceedings on the Supreme Court of India YouTube channel.",
        ],
      },
      {
        phase: "5-year integrated law degree (BA LLB)",
        steps: [
          "Aim for a National Law University; a strong state or private NLU is a fine second route.",
          "Do a court/NGO/firm internship every single vacation from year 1 — internships decide placements.",
          "Join moot court, publish one blog/article a year, learn legal research on SCC Online / Manupatra.",
        ],
      },
      {
        phase: "First 3 years of practice",
        steps: [
          "Choose a lane: litigation, corporate, IP, tax, human rights, or judiciary.",
          "Litigation: join a senior advocate's chambers. Corporate: target tier-1 firm day-zero recruitment.",
          "Judiciary route: begin state judicial services prep in final year.",
        ],
      },
    ],
    resources: [
      {
        name: "India Code — every central law, official",
        url: "https://www.indiacode.nic.in",
        type: "Free",
        kind: "Official",
        note: "The government's own bare-act library. Learn to read a bare act early.",
      },
      {
        name: "Supreme Court of India — judgments & live streaming",
        url: "https://www.sci.gov.in",
        type: "Free",
        kind: "Official",
        note: "Read one landmark judgment a month. Nothing teaches legal reasoning faster.",
      },
      {
        name: "NALSAR / NLU open courses on SWAYAM",
        url: "https://swayam.gov.in",
        type: "Free",
        kind: "Course",
        note: "University-grade constitutional and contract law courses with certificates.",
      },
      {
        name: "LiveLaw & Bar and Bench",
        url: "https://www.livelaw.in",
        type: "Free",
        kind: "Read",
        note: "Daily legal news. Reading these for a year makes interviews easy.",
      },
      {
        name: "Harvard CopyrightX / Yale open law lectures",
        url: "https://opencoursesonline.yale.edu",
        type: "Free",
        kind: "Course",
        note: "World-class lectures, free — great for your CV and your thinking.",
      },
      {
        name: "LawSikho / LawCtopus internships board",
        url: "https://www.lawctopus.com/internships/",
        type: "Freemium",
        kind: "Practice",
        note: "Real internship listings for law students across India.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "ias",
    name: "IAS / Civil Services",
    hindi: "आईएएस / सिविल सेवा",
    emoji: "🏛️",
    stream: "humanities",
    why: "You want to fix things at scale — districts, policy, people. This is the hardest exam in India and the widest impact.",
    interestIds: ["i-law", "i-people"],
    keywords: [
      "ias",
      "ips",
      "ifs",
      "upsc",
      "civil service",
      "collector",
      "administrat",
      "sdm",
      "pcs",
      "आईएएस",
      "यूपीएससी",
      "कलेक्टर",
      "प्रशासन",
    ],
    exams: ["UPSC CSE (Prelims, Mains, Interview)", "State PCS", "CDS/CAPF as alternates"],
    subjects: ["Any stream is allowed", "History", "Geography", "Polity", "Economics"],
    milestones: [
      {
        phase: "Class 9–12 — quiet foundation",
        steps: [
          "Read NCERT History, Geography, Polity and Economics from Class 6–12 — this is literally the UPSC base.",
          "Newspaper daily, 30 minutes, with a one-page notes habit.",
          "Pick any graduation subject you enjoy; UPSC does not care which.",
        ],
      },
      {
        phase: "Graduation years — serious start",
        steps: [
          "Finish standard books: Laxmikanth (Polity), Spectrum (Modern History), Ramesh Singh (Economy).",
          "Pick your optional subject by year 2 and finish it once before the first attempt.",
          "Write one answer daily; UPSC Mains is a writing exam, not a reading exam.",
          "Attempt CSAT and Prelims mocks from year 3.",
        ],
      },
      {
        phase: "Attempt year",
        steps: [
          "Prelims: 60+ full mocks with analysis. Mains: 2 full test series.",
          "Track current affairs through PIB, Yojana and Rajya Sabha TV debates.",
          "Build a DAF-ready personality: hobbies, internships, one social project.",
        ],
      },
      {
        phase: "Plan B is compulsory",
        steps: [
          "Run a parallel option — state PCS, RBI Grade B, SSC CGL, or a job/degree.",
          "Set an attempt limit for yourself and honour it.",
        ],
      },
    ],
    resources: [
      {
        name: "UPSC official website",
        url: "https://upsc.gov.in",
        type: "Free",
        kind: "Official",
        note: "Syllabus, notifications and past 10 years' question papers — read the syllabus before any coaching.",
      },
      {
        name: "NCERT textbooks (Class 6–12)",
        url: "https://ncert.nic.in/textbook.php",
        type: "Free",
        kind: "Course",
        note: "Free PDFs. Every topper starts here.",
      },
      {
        name: "PIB & Yojana magazine",
        url: "https://www.pib.gov.in",
        type: "Free",
        kind: "Read",
        note: "Government's own current affairs — cleaner than most coaching notes.",
      },
      {
        name: "Sansad TV / Rajya Sabha TV debates",
        url: "https://www.youtube.com/@sansadtv",
        type: "Free",
        kind: "Read",
        note: "Policy debates that give you Mains-quality arguments.",
      },
      {
        name: "SWAYAM public administration & economics courses",
        url: "https://swayam.gov.in",
        type: "Free",
        kind: "Course",
        note: "IGNOU/IIT courses that double as optional-subject material.",
      },
      {
        name: "ForumIAS free answer-writing community",
        url: "https://forumias.com",
        type: "Freemium",
        kind: "Community",
        note: "Post your answers, get peer review from serious aspirants.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "doctor",
    name: "Doctor & Medicine",
    hindi: "डॉक्टर और चिकित्सा",
    emoji: "🩺",
    stream: "medical",
    why: "You are curious about the body and steady under pressure. It is a long road with unmatched respect and meaning.",
    interestIds: ["i-health", "i-bio"],
    keywords: [
      "doctor",
      "mbbs",
      "neet",
      "surgeon",
      "medicine",
      "hospital",
      "nurse",
      "physio",
      "dentist",
      "डॉक्टर",
      "एमबीबीएस",
      "नीट",
    ],
    exams: ["NEET-UG", "AIIMS/JIPMER (via NEET)", "NEET-PG later", "INI-CET"],
    subjects: ["Physics", "Chemistry", "Biology", "English"],
    milestones: [
      {
        phase: "Class 9–10",
        steps: [
          "Master NCERT Biology diagrams and terminology early.",
          "Build Physics and Chemistry basics — most NEET failures are Physics failures.",
          "Shadow a doctor or visit a PHC once to confirm you really want this.",
        ],
      },
      {
        phase: "Class 11–12 — NEET years",
        steps: [
          "NCERT Biology line by line, twice. 90+ of the Bio questions come from it.",
          "Daily target: 60 Bio + 30 Chem + 30 Phy questions.",
          "One full NEET mock every week from Class 12 onwards, with error logging.",
        ],
      },
      {
        phase: "MBBS (4.5 years + internship)",
        steps: [
          "Focus on clinical postings, not just theory. Talk to patients.",
          "Choose a specialisation direction by third year; start NEET-PG prep in final year.",
        ],
      },
      {
        phase: "If NEET does not clear",
        steps: [
          "Strong alternates: BDS, BAMS/BHMS, Nursing, Physiotherapy, B.Sc Allied Health, Pharmacy, Biotechnology, Public Health.",
          "These are careers, not consolation prizes — many pay and heal just as well.",
        ],
      },
    ],
    resources: [
      {
        name: "NTA NEET official portal",
        url: "https://neet.nta.nic.in",
        type: "Free",
        kind: "Official",
        note: "Syllabus, past papers and exact exam rules.",
      },
      {
        name: "NCERT Biology, Physics, Chemistry PDFs",
        url: "https://ncert.nic.in/textbook.php",
        type: "Free",
        kind: "Course",
        note: "The single most important NEET resource, free.",
      },
      {
        name: "Khan Academy NEET / MCAT biology",
        url: "https://www.khanacademy.org/science/biology",
        type: "Free",
        kind: "Course",
        note: "Concept videos with Hindi options.",
      },
      {
        name: "Osmosis & Ninja Nerd (YouTube)",
        url: "https://www.youtube.com/@NinjaNerdOfficial",
        type: "Free",
        kind: "Course",
        note: "Medical-school-level physiology explained visually — free.",
      },
      {
        name: "NPTEL Biotechnology & Human Physiology",
        url: "https://nptel.ac.in",
        type: "Free",
        kind: "Course",
        note: "IIT-run certified courses that look excellent on any application.",
      },
      {
        name: "PubMed & WHO learning",
        url: "https://openwho.org",
        type: "Free",
        kind: "Read",
        note: "Real research and WHO courses — start reading science like a doctor now.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "software",
    name: "Software, AI & Data",
    hindi: "सॉफ्टवेयर, एआई और डेटा",
    emoji: "💻",
    stream: "science",
    why: "You like building things that work. This field rewards proof-of-work far more than marks.",
    interestIds: ["i-tech"],
    keywords: [
      "code",
      "coding",
      "programmer",
      "software",
      "developer",
      "app",
      "website",
      "ai",
      "machine learning",
      "data",
      "cyber",
      "hacker",
      "कोडिंग",
      "सॉफ्टवेयर",
      "प्रोग्रामर",
    ],
    exams: ["JEE Main / Advanced", "State CETs", "BITSAT", "or skip exams and build a portfolio"],
    subjects: ["Maths", "Physics", "Computer Science", "English"],
    milestones: [
      {
        phase: "Start now (any class)",
        steps: [
          "Learn Python properly in 8 weeks, then build 3 small tools you personally need.",
          "Put every project on GitHub with a README — this is your real CV.",
          "Learn Git, the command line and how to read documentation.",
        ],
      },
      {
        phase: "Class 11–12",
        steps: [
          "Keep Maths strong; JEE opens IITs/NITs but is not the only door.",
          "Do one open-source contribution and one hackathon.",
          "Solve 150 problems on data structures (arrays, strings, trees, graphs).",
        ],
      },
      {
        phase: "College years",
        steps: [
          "Year 1: DSA + one web/mobile stack. Year 2: internship + real users. Year 3: specialise (AI, backend, security, data).",
          "Ship one public product with actual users — this beats any certificate.",
          "Write about what you build; visibility gets you interviews.",
        ],
      },
      {
        phase: "Getting hired",
        steps: [
          "300+ DSA problems, 3 strong projects, 1 internship, clean GitHub and LinkedIn.",
          "Apply to startups too — they hire on skill, not college tier.",
        ],
      },
    ],
    resources: [
      {
        name: "CS50x — Harvard's computer science course",
        url: "https://cs50.harvard.edu/x/",
        type: "Free",
        kind: "Course",
        note: "The best free CS foundation in the world. Finish it and you are ahead of most graduates.",
      },
      {
        name: "freeCodeCamp full curriculum",
        url: "https://www.freecodecamp.org",
        type: "Free",
        kind: "Course",
        note: "Thousands of hours of certified web, data and Python training.",
      },
      {
        name: "NPTEL / IIT courses on DSA & AI",
        url: "https://nptel.ac.in",
        type: "Free",
        kind: "Course",
        note: "IIT professors, free certificates recognised by Indian recruiters.",
      },
      {
        name: "GitHub — publish everything you build",
        url: "https://github.com",
        type: "Free",
        kind: "Practice",
        note: "Recruiters check GitHub before your resume. Commit weekly.",
      },
      {
        name: "Kaggle — datasets, notebooks and competitions",
        url: "https://www.kaggle.com",
        type: "Free",
        kind: "Practice",
        note: "The fastest way to prove data and AI skill without a degree.",
      },
      {
        name: "LeetCode + NeetCode roadmap",
        url: "https://neetcode.io",
        type: "Freemium",
        kind: "Practice",
        note: "Structured interview preparation used by everyone who cracks product companies.",
      },
      {
        name: "Product Hunt — launch what you build",
        url: "https://www.producthunt.com",
        type: "Free",
        kind: "Community",
        note: "Where new products get their first users. Launching once teaches more than a semester.",
      },
      {
        name: "Unstop — hackathons and internships for Indian students",
        url: "https://unstop.com",
        type: "Free",
        kind: "Community",
        note: "Competitions with real prizes and hiring pipelines.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "engineering",
    name: "Core Engineering & Space",
    hindi: "कोर इंजीनियरिंग और अंतरिक्ष",
    emoji: "🛰️",
    stream: "science",
    why: "You want to build physical things — machines, circuits, rockets, bridges.",
    interestIds: ["i-engineering"],
    keywords: [
      "engineer",
      "mechanical",
      "electrical",
      "civil",
      "robot",
      "space",
      "isro",
      "rocket",
      "aerospace",
      "इंजीनियर",
      "अंतरिक्ष",
      "इसरो",
    ],
    exams: ["JEE Main / Advanced", "State CET", "GATE later", "ISRO/DRDO recruitment"],
    subjects: ["Physics", "Chemistry", "Maths"],
    milestones: [
      {
        phase: "Class 9–10",
        steps: [
          "Build things: Arduino kits, model rockets, simple robots.",
          "Master Physics numericals — engineering is applied physics.",
        ],
      },
      {
        phase: "Class 11–12",
        steps: [
          "JEE prep with NCERT + HC Verma + previous years.",
          "Enter Atal Tinkering Lab, Science Olympiad or ISRO's student programmes.",
        ],
      },
      {
        phase: "B.Tech / B.E.",
        steps: [
          "Learn CAD, SolidWorks/Fusion 360 and one simulation tool.",
          "Join the college racing/rocketry/robotics team — recruiters value this hugely.",
          "Do an industrial internship every summer.",
        ],
      },
      {
        phase: "Career entry",
        steps: [
          "Core jobs, GATE + M.Tech, ISRO/DRDO/BARC exams, or public sector PSU via GATE.",
        ],
      },
    ],
    resources: [
      {
        name: "NPTEL core engineering courses",
        url: "https://nptel.ac.in",
        type: "Free",
        kind: "Course",
        note: "Full IIT semesters in mechanical, civil, electrical — free with certificates.",
      },
      {
        name: "MIT OpenCourseWare",
        url: "https://ocw.mit.edu",
        type: "Free",
        kind: "Course",
        note: "MIT's actual engineering lectures, assignments and exams.",
      },
      {
        name: "ISRO — START programme & official site",
        url: "https://www.isro.gov.in",
        type: "Free",
        kind: "Official",
        note: "Free space-science training for Indian students.",
      },
      {
        name: "Autodesk Fusion 360 for students",
        url: "https://www.autodesk.com/education/edu-software/overview",
        type: "Free",
        kind: "Practice",
        note: "Professional CAD software, free with a student email.",
      },
      {
        name: "Arduino Project Hub",
        url: "https://projecthub.arduino.cc",
        type: "Free",
        kind: "Practice",
        note: "Thousands of buildable projects with parts lists.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "business",
    name: "Business & Startups",
    hindi: "बिज़नेस और स्टार्टअप",
    emoji: "📈",
    stream: "commerce",
    why: "You see opportunities and want to own the outcome. Start small, start now — this field pays for proof, not permission.",
    interestIds: ["i-business", "i-marketing"],
    keywords: [
      "business",
      "startup",
      "entrepreneur",
      "founder",
      "company",
      "shop",
      "sell",
      "trade",
      "बिज़नेस",
      "व्यापार",
      "स्टार्टअप",
      "दुकान",
    ],
    exams: ["CUET for BBA/BMS", "IPMAT (IIM Indore/Rohtak, after Class 12)", "CAT later for MBA"],
    subjects: ["Accountancy", "Business Studies", "Economics", "Maths (recommended)"],
    milestones: [
      {
        phase: "Class 9–12 — run something real",
        steps: [
          "Earn your first ₹1,000 yourself: tutoring, reselling, design gigs, an event stall.",
          "Read one business case a week; follow founders on LinkedIn and X.",
          "Learn Excel/Sheets, basic accounting and how GST works.",
        ],
      },
      {
        phase: "Choosing the degree",
        steps: [
          "IPMAT for a 5-year IIM programme, or BBA/BMS/B.Com (Hons) at a strong college.",
          "College brand matters less than the ventures you run while there.",
        ],
      },
      {
        phase: "College years",
        steps: [
          "Start one venture, join E-Cell, do two internships at startups (not just big brands).",
          "Learn sales personally — cold calls, DMs, negotiation. Every founder skill starts here.",
        ],
      },
      {
        phase: "After graduation",
        steps: [
          "Either build full-time (apply to Startup India, incubators, YC Startup School) or take 2 years at a fast-growing startup to learn on someone else's money.",
          "MBA is optional and better after 3–4 years of work.",
        ],
      },
    ],
    resources: [
      {
        name: "Startup India — official government portal",
        url: "https://www.startupindia.gov.in",
        type: "Free",
        kind: "Official",
        note: "Free learning programme, registration, funding schemes and mentor network for Indian founders.",
      },
      {
        name: "Y Combinator Startup School",
        url: "https://www.startupschool.org",
        type: "Free",
        kind: "Course",
        note: "The world's top accelerator teaching you for free, with a global founder community.",
      },
      {
        name: "Product Hunt",
        url: "https://www.producthunt.com",
        type: "Free",
        kind: "Community",
        note: "Launch your product, study what wins, talk to makers worldwide.",
      },
      {
        name: "Harvard Business School Online free courses",
        url: "https://online.hbs.edu/courses/",
        type: "Freemium",
        kind: "Course",
        note: "Business essentials taught with real cases.",
      },
      {
        name: "Indian startup media: Inc42, YourStory, Entrackr",
        url: "https://inc42.com",
        type: "Freemium",
        kind: "Read",
        note: "Know who is raising money, what is dying, and why.",
      },
      {
        name: "Unstop & E-Cell IIT case competitions",
        url: "https://unstop.com",
        type: "Free",
        kind: "Practice",
        note: "National case competitions — winning one changes your CV.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "finance",
    name: "CA, Finance & Markets",
    hindi: "सीए, फाइनेंस और बाज़ार",
    emoji: "💹",
    stream: "commerce",
    why: "Numbers make sense to you. This is the most reliable high-income path in commerce.",
    interestIds: ["i-finance"],
    keywords: [
      "ca ",
      "chartered accountant",
      "account",
      "finance",
      "share",
      "stock",
      "investment",
      "bank",
      "audit",
      "cfa",
      "सीए",
      "अकाउंट",
      "शेयर",
      "बैंक",
    ],
    exams: ["CA Foundation → Intermediate → Final (ICAI)", "CS", "CMA", "CFA", "CUET for B.Com"],
    subjects: ["Accountancy", "Economics", "Maths", "Business Studies"],
    milestones: [
      {
        phase: "Class 11–12",
        steps: [
          "Register for CA Foundation after Class 10 through ICAI; write it after Class 12.",
          "Get accounting fundamentals airtight — journal, ledger, final accounts.",
          "Track markets with a virtual portfolio; learn how a balance sheet is read.",
        ],
      },
      {
        phase: "CA journey (3.5–5 years)",
        steps: [
          "Foundation → Intermediate → 2 years of articleship → Final.",
          "Do articleship at a firm that gives audit and tax exposure, not photocopying.",
          "Parallel B.Com through IGNOU keeps a degree in hand.",
        ],
      },
      {
        phase: "Alternate finance routes",
        steps: [
          "B.Com (Hons)/BBA Finance → CFA or MBA Finance → investment banking, equity research, fintech.",
          "NISM certifications open capital-market jobs directly.",
        ],
      },
      {
        phase: "First jobs",
        steps: [
          "Big 4 audit, industry finance, banking, equity research, or your own practice.",
        ],
      },
    ],
    resources: [
      {
        name: "ICAI — official CA study material (BoS)",
        url: "https://www.icai.org/post/bos-knowledge-portal",
        type: "Free",
        kind: "Official",
        note: "The full CA syllabus and question banks, free from the institute itself.",
      },
      {
        name: "NISM certifications (SEBI)",
        url: "https://www.nism.ac.in",
        type: "Paid",
        kind: "Official",
        note: "Regulator-issued certificates that qualify you for real market jobs.",
      },
      {
        name: "NSE Academy & BSE Institute free modules",
        url: "https://www.nseindia.com/learn/nse-academy",
        type: "Freemium",
        kind: "Course",
        note: "Exchange-run training on markets and derivatives.",
      },
      {
        name: "CFA Institute Investment Foundations",
        url: "https://www.cfainstitute.org",
        type: "Freemium",
        kind: "Course",
        note: "Global finance credential path — start with the free foundations material.",
      },
      {
        name: "Zerodha Varsity",
        url: "https://zerodha.com/varsity/",
        type: "Free",
        kind: "Course",
        note: "The clearest free Indian markets education there is, in English and Hindi.",
      },
      {
        name: "Wall Street Prep / Corporate Finance Institute free tools",
        url: "https://corporatefinanceinstitute.com/resources/",
        type: "Freemium",
        kind: "Practice",
        note: "Financial modelling templates used in real banking jobs.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "marketing",
    name: "Marketing, Brands & Sales",
    hindi: "मार्केटिंग, ब्रांड और सेल्स",
    emoji: "🛍️",
    stream: "commerce",
    why: "You understand people and persuasion. Every company on earth needs this, and you can start earning while still in school.",
    interestIds: ["i-marketing", "i-business"],
    keywords: [
      "marketing",
      "brand",
      "advertis",
      "sales",
      "social media",
      "influencer",
      "seo",
      "मार्केटिंग",
      "ब्रांड",
      "विज्ञापन",
    ],
    exams: ["CUET for BBA/BMS", "IPMAT", "CAT later"],
    subjects: ["Business Studies", "Economics", "English", "Psychology (optional)"],
    milestones: [
      {
        phase: "Start immediately",
        steps: [
          "Run one social page to 1,000 followers on a topic you love — that is your live case study.",
          "Get Google Digital Garage and Meta Blueprint certificates (free).",
          "Offer free social media help to one local shop; ask for a testimonial.",
        ],
      },
      {
        phase: "Class 11–12",
        steps: [
          "Learn Canva, basic video editing, copywriting and analytics.",
          "Take on 2 paid freelance clients — real money beats theory.",
        ],
      },
      {
        phase: "College",
        steps: [
          "BBA/BMS/Mass Comm; join the marketing club and win 2 case competitions.",
          "Intern at an agency and a startup — very different lessons.",
        ],
      },
      {
        phase: "Career",
        steps: [
          "Brand management, performance marketing, growth, content, or your own agency.",
        ],
      },
    ],
    resources: [
      {
        name: "Google Digital Garage & Google Ads Skillshop",
        url: "https://skillshop.withgoogle.com",
        type: "Free",
        kind: "Course",
        note: "Free, globally recognised digital marketing certificates.",
      },
      {
        name: "Meta Blueprint",
        url: "https://www.facebook.com/business/learn",
        type: "Free",
        kind: "Course",
        note: "Official Instagram/Facebook ads training.",
      },
      {
        name: "HubSpot Academy",
        url: "https://academy.hubspot.com",
        type: "Free",
        kind: "Course",
        note: "Content, inbound and sales certifications recruiters actually recognise.",
      },
      {
        name: "Ahrefs / Semrush free SEO academies",
        url: "https://www.semrush.com/academy/",
        type: "Free",
        kind: "Course",
        note: "Learn search marketing from the tools professionals pay for.",
      },
      {
        name: "Product Hunt & Indie Hackers",
        url: "https://www.indiehackers.com",
        type: "Free",
        kind: "Community",
        note: "Watch real marketers share numbers, tactics and failures.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "design",
    name: "Design, Art & Fashion",
    hindi: "डिज़ाइन, कला और फैशन",
    emoji: "🎨",
    stream: "creative",
    why: "You see what others miss. Design is a serious, well-paid profession in India now — portfolio first, marks second.",
    interestIds: ["i-design"],
    keywords: [
      "design",
      "art",
      "draw",
      "paint",
      "fashion",
      "ux",
      "ui",
      "illustrat",
      "architect",
      "interior",
      "डिज़ाइन",
      "कला",
      "फैशन",
    ],
    exams: ["NID DAT", "UCEED (IITs)", "NIFT entrance", "CEED (PG)", "NATA for architecture"],
    subjects: ["Any stream", "Fine Arts", "English", "Maths (for UCEED/NATA)"],
    milestones: [
      {
        phase: "Class 9–10 — sketchbook years",
        steps: [
          "Draw daily for 30 minutes; fill one sketchbook every 3 months.",
          "Learn Figma and Canva; redesign one bad poster/app screen a week.",
        ],
      },
      {
        phase: "Class 11–12 — portfolio + entrance",
        steps: [
          "Build a 15-piece portfolio: observation drawings, product ideas, digital work.",
          "Prepare for NID DAT / UCEED / NIFT — practice creative aptitude papers weekly.",
        ],
      },
      {
        phase: "Design school",
        steps: [
          "Specialise: UX/product, communication, fashion, industrial, animation, interior.",
          "Do live client projects and publish every one on Behance/Dribbble.",
        ],
      },
      {
        phase: "Career",
        steps: [
          "Studio, in-house product team, freelance, or your own label. UX designers in India are hired heavily by tech companies.",
        ],
      },
    ],
    resources: [
      {
        name: "NID / NIFT / UCEED official portals",
        url: "https://admissions.nid.edu",
        type: "Free",
        kind: "Official",
        note: "Exact syllabus, sample papers and portfolio expectations.",
      },
      {
        name: "Behance & Dribbble",
        url: "https://www.behance.net",
        type: "Free",
        kind: "Community",
        note: "Publish your work where studios recruit from. Post monthly.",
      },
      {
        name: "Figma for education + Figma Community",
        url: "https://www.figma.com/education/",
        type: "Free",
        kind: "Practice",
        note: "Free pro plan for students, plus thousands of real design files to learn from.",
      },
      {
        name: "Google UX Design Certificate (Coursera, financial aid)",
        url: "https://www.coursera.org/professional-certificates/google-ux-design",
        type: "Freemium",
        kind: "Course",
        note: "Job-ready UX training; apply for financial aid to take it free.",
      },
      {
        name: "Domestika & Skillshare craft courses",
        url: "https://www.domestika.org",
        type: "Paid",
        kind: "Course",
        note: "Worth paying for once you know your medium — taught by working artists.",
      },
      {
        name: "Adobe Creative Cloud student pricing",
        url: "https://www.adobe.com/in/creativecloud/buy/students.html",
        type: "Paid",
        kind: "Practice",
        note: "Industry-standard tools at student rates.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "media",
    name: "Film, Content & Media",
    hindi: "फ़िल्म, कंटेंट और मीडिया",
    emoji: "🎬",
    stream: "creative",
    why: "You tell stories people remember. Your phone is already a film school — the portfolio matters more than any degree.",
    interestIds: ["i-media"],
    keywords: [
      "film",
      "movie",
      "cinema",
      "acting",
      "direct",
      "youtube",
      "content",
      "video",
      "edit",
      "music",
      "singer",
      "dance",
      "photograph",
      "फ़िल्म",
      "संगीत",
      "वीडियो",
    ],
    exams: ["FTII / SRFTI JET", "Mass Communication CUET", "IIMC entrance"],
    subjects: ["Any stream", "English", "Sociology/Psychology", "Fine Arts"],
    milestones: [
      {
        phase: "Right now",
        steps: [
          "Make one 60-second video every week on your phone and publish it. 52 videos in a year beats any course.",
          "Learn DaVinci Resolve (free) or CapCut properly.",
        ],
      },
      {
        phase: "Class 11–12",
        steps: [
          "Assist on any shoot you can find — wedding, ad, college fest, YouTube channel.",
          "Study film language: shot types, sound, story structure. Watch with subtitles and notes.",
        ],
      },
      {
        phase: "After Class 12",
        steps: [
          "FTII/SRFTI/Whistling Woods, Mass Comm degree, or straight into freelance production.",
          "Build a reel and a rate card by year 2.",
        ],
      },
      {
        phase: "Career",
        steps: [
          "Direction, editing, cinematography, sound, content creation, brand films, OTT production.",
        ],
      },
    ],
    resources: [
      {
        name: "DaVinci Resolve (free) + official training",
        url: "https://www.blackmagicdesign.com/products/davinciresolve/training",
        type: "Free",
        kind: "Practice",
        note: "Hollywood-grade editing and colour software, free, with official certification courses.",
      },
      {
        name: "FTII Pune — courses & open workshops",
        url: "https://www.ftii.ac.in",
        type: "Freemium",
        kind: "Official",
        note: "India's premier film institute; also runs short skill courses.",
      },
      {
        name: "YouTube Creator Academy & Creator Insider",
        url: "https://creatoracademy.youtube.com",
        type: "Free",
        kind: "Course",
        note: "Learn distribution — talent without audience stays invisible.",
      },
      {
        name: "No Film School & Every Frame a Painting",
        url: "https://nofilmschool.com",
        type: "Free",
        kind: "Read",
        note: "Craft-level filmmaking education from working professionals.",
      },
      {
        name: "Epic Games / Unreal for virtual production",
        url: "https://dev.epicgames.com/community/unreal-engine/learning",
        type: "Free",
        kind: "Course",
        note: "Where film and games are heading — free professional training.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "psychology",
    name: "Psychology & Counselling",
    hindi: "मनोविज्ञान और काउंसलिंग",
    emoji: "🫶",
    stream: "humanities",
    why: "People trust you with their pain. India has a severe shortage of trained mental-health professionals.",
    interestIds: ["i-people"],
    keywords: [
      "psycholog",
      "counsel",
      "therapy",
      "mental health",
      "mind",
      "social work",
      "मनोविज्ञान",
      "काउंसलिंग",
      "मानसिक",
    ],
    exams: ["CUET (BA/BSc Psychology)", "NIMHANS entrance", "TISS/CUET-PG for MA & MSW", "RCI licensing"],
    subjects: ["Psychology", "Biology or Sociology", "English", "Statistics helps"],
    milestones: [
      {
        phase: "Class 11–12",
        steps: [
          "Take Psychology if offered; otherwise read Class 11–12 NCERT Psychology on your own.",
          "Volunteer with a helpline or NGO (with adult supervision) to test your temperament.",
        ],
      },
      {
        phase: "Graduation",
        steps: [
          "BA/BSc Psychology (Hons). Learn research methods and statistics seriously.",
          "Get certified in basic counselling skills; assist a licensed practitioner.",
        ],
      },
      {
        phase: "Post-graduation — this is compulsory",
        steps: [
          "MA/MSc Clinical or Counselling Psychology, then M.Phil/PsyD with RCI registration to practise clinically.",
          "Alternates: Organisational Psychology (HR), School Counselling, MSW, Research.",
        ],
      },
      {
        phase: "Practice",
        steps: [
          "Clinic, hospital, school, corporate, or teletherapy platforms. Supervision and self-care are part of the job.",
        ],
      },
    ],
    resources: [
      {
        name: "NIMHANS Digital Academy",
        url: "https://nimhansdigitalacademy.in",
        type: "Freemium",
        kind: "Official",
        note: "India's top mental-health institute training students and professionals online.",
      },
      {
        name: "Rehabilitation Council of India (RCI)",
        url: "https://rehabcouncil.nic.in",
        type: "Free",
        kind: "Official",
        note: "The licensing body — read the rules before choosing any course.",
      },
      {
        name: "Yale 'Science of Well-Being' & Positive Psychology (Coursera)",
        url: "https://www.coursera.org/learn/the-science-of-well-being",
        type: "Freemium",
        kind: "Course",
        note: "World-class psychology teaching, free to audit.",
      },
      {
        name: "APA & Psychology Today professional reading",
        url: "https://www.apa.org",
        type: "Free",
        kind: "Read",
        note: "Learn the field's real vocabulary and ethics.",
      },
      {
        name: "TISS & Ashoka University open lectures",
        url: "https://www.tiss.edu",
        type: "Free",
        kind: "Read",
        note: "Indian social-science research and MSW pathways.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "teaching",
    name: "Teaching, Research & Writing",
    hindi: "शिक्षण, शोध और लेखन",
    emoji: "📚",
    stream: "humanities",
    why: "You explain things well and love a subject deeply. Teaching and research shape everyone else's future.",
    interestIds: ["i-people"],
    keywords: [
      "teach",
      "teacher",
      "professor",
      "research",
      "writer",
      "author",
      "journalis",
      "history",
      "शिक्षक",
      "अध्यापक",
      "लेखक",
      "पत्रकार",
    ],
    exams: ["CUET", "CTET/State TET", "UGC NET / JRF", "IIMC & mass-comm entrances"],
    subjects: ["Your favourite subject, deeply", "English", "History/Sociology/Literature"],
    milestones: [
      {
        phase: "School",
        steps: [
          "Teach a younger student weekly — free tutoring builds the exact skill.",
          "Start a blog or newsletter; write 500 words a week.",
        ],
      },
      {
        phase: "Graduation",
        steps: [
          "Honours in your subject. Assist a professor with research. Publish in a student journal.",
          "For school teaching: B.Ed + CTET. For college: MA → NET/JRF → PhD.",
        ],
      },
      {
        phase: "Building authority",
        steps: [
          "Present at one conference, publish two articles, build an online teaching presence.",
        ],
      },
      {
        phase: "Career",
        steps: [
          "School teaching, professorship, EdTech content, journalism, policy research, publishing.",
        ],
      },
    ],
    resources: [
      {
        name: "UGC NET official portal",
        url: "https://ugcnet.nta.ac.in",
        type: "Free",
        kind: "Official",
        note: "Syllabus and past papers for the lectureship qualification.",
      },
      {
        name: "DIKSHA & NCERT teacher training",
        url: "https://diksha.gov.in",
        type: "Free",
        kind: "Course",
        note: "Government teacher-training modules with certificates.",
      },
      {
        name: "Coursera 'Learning How to Learn' + Teaching specialisations",
        url: "https://www.coursera.org/learn/learning-how-to-learn",
        type: "Free",
        kind: "Course",
        note: "The most-taken course in the world on how learning actually works.",
      },
      {
        name: "JSTOR & Google Scholar",
        url: "https://scholar.google.com",
        type: "Free",
        kind: "Read",
        note: "Read real papers early; it separates researchers from readers.",
      },
      {
        name: "Substack — publish your own writing",
        url: "https://substack.com",
        type: "Free",
        kind: "Practice",
        note: "A public body of writing is the strongest application you can send anywhere.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "sports",
    name: "Sports, Fitness & Coaching",
    hindi: "खेल, फिटनेस और कोचिंग",
    emoji: "🏅",
    stream: "skilled",
    why: "Your body and discipline are your instrument. There is a career here even beyond playing.",
    interestIds: ["i-sports"],
    keywords: [
      "sport",
      "cricket",
      "football",
      "athlet",
      "gym",
      "fitness",
      "coach",
      "yoga",
      "खेल",
      "क्रिकेट",
      "फिटनेस",
    ],
    exams: ["SAI trials", "Khelo India selections", "BPEd/NIS Patiala coaching diplomas"],
    subjects: ["Physical Education", "Biology", "Psychology"],
    milestones: [
      {
        phase: "Now",
        steps: [
          "Join a district-level academy and register for Khelo India talent scouting.",
          "Track training, sleep and nutrition in a diary — professionals measure everything.",
        ],
      },
      {
        phase: "Class 11–12",
        steps: [
          "Take Physical Education; compete at state level; keep academics safe as parallel security.",
          "Get first-aid and basic fitness certification.",
        ],
      },
      {
        phase: "After school",
        steps: [
          "BPEd/BSc Sports Science, NIS Patiala coaching diploma, or sports management degree.",
          "Sports quota gives entry to railways, police, banks and defence jobs.",
        ],
      },
      {
        phase: "Careers beyond playing",
        steps: [
          "Coaching, strength & conditioning, physiotherapy, sports nutrition, analytics, management, commentary.",
        ],
      },
    ],
    resources: [
      {
        name: "Khelo India & Sports Authority of India",
        url: "https://kheloindia.gov.in",
        type: "Free",
        kind: "Official",
        note: "Government scholarships, trials and academies for young athletes.",
      },
      {
        name: "NIS Patiala coaching diplomas",
        url: "https://sportsauthorityofindia.nic.in",
        type: "Paid",
        kind: "Official",
        note: "India's recognised coaching qualification.",
      },
      {
        name: "NASM / ACE fitness certifications",
        url: "https://www.nasm.org",
        type: "Paid",
        kind: "Course",
        note: "Global personal-training credentials that let you earn while studying.",
      },
      {
        name: "Olympic Channel & IOC athlete learning",
        url: "https://olympics.com/athlete365",
        type: "Free",
        kind: "Course",
        note: "Free training on nutrition, mindset and career planning from the IOC.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "defence",
    name: "Defence, Pilot & Aviation",
    hindi: "रक्षा, पायलट और विमानन",
    emoji: "✈️",
    stream: "skilled",
    why: "You want structure, service and adventure. Selection is tough but the process is completely transparent.",
    interestIds: ["i-travel"],
    keywords: [
      "army",
      "navy",
      "air force",
      "nda",
      "defence",
      "soldier",
      "pilot",
      "aviation",
      "merchant navy",
      "सेना",
      "पायलट",
      "एनडीए",
    ],
    exams: ["NDA (after Class 12)", "CDS", "AFCAT", "DGCA CPL exams", "IMU CET (merchant navy)"],
    subjects: ["Physics", "Maths (compulsory for NDA Air Force/Navy & pilot)", "English"],
    milestones: [
      {
        phase: "Class 9–12",
        steps: [
          "Physics + Maths are non-negotiable for pilot and technical entries.",
          "Daily fitness: 5 km run, push-ups, swimming. SSB tests stamina and personality.",
          "Write NDA right after Class 12 — two attempts before you even graduate.",
        ],
      },
      {
        phase: "SSB interview preparation",
        steps: [
          "Practice OIR, PPDT, group tasks and the personal interview.",
          "Build genuine leadership evidence: NCC, sports captaincy, volunteering.",
        ],
      },
      {
        phase: "Pilot route (civil)",
        steps: [
          "Class 12 with Physics & Maths → DGCA exams → CPL with 200 flying hours at a DGCA-approved school.",
          "Budget honestly: CPL costs ₹35–60 lakh; scholarships and cadet programmes exist.",
        ],
      },
      {
        phase: "Alternatives with the same spirit",
        steps: [
          "Merchant navy (IMU CET), Coast Guard, CAPF, state police, aircraft maintenance engineering, air traffic control.",
        ],
      },
    ],
    resources: [
      {
        name: "UPSC NDA & CDS official notifications",
        url: "https://upsc.gov.in",
        type: "Free",
        kind: "Official",
        note: "Eligibility, syllabus and past papers straight from the source.",
      },
      {
        name: "Join Indian Army / Navy / Air Force portals",
        url: "https://joinindianarmy.nic.in",
        type: "Free",
        kind: "Official",
        note: "All entry schemes, including 10+2 technical entries most students never hear about.",
      },
      {
        name: "DGCA — pilot licensing rules",
        url: "https://www.dgca.gov.in",
        type: "Free",
        kind: "Official",
        note: "The exact legal path to a commercial pilot licence in India.",
      },
      {
        name: "SSB Crack & Defence Direct Education (YouTube)",
        url: "https://www.youtube.com/@SSBCrackOfficial",
        type: "Freemium",
        kind: "Community",
        note: "Recommended candidates sharing exactly how SSB works.",
      },
      ...COMMON_PRO,
    ],
  },
  {
    id: "hands",
    name: "Culinary, Trades & Hospitality",
    hindi: "पाककला, कारीगरी और आतिथ्य",
    emoji: "🔧",
    stream: "skilled",
    why: "You learn with your hands and see results the same day. These skills earn fast and travel worldwide.",
    interestIds: ["i-hands"],
    keywords: [
      "chef",
      "cook",
      "bake",
      "hotel",
      "hospitality",
      "repair",
      "mechanic",
      "electrician",
      "carpenter",
      "beauty",
      "salon",
      "शेफ",
      "खाना",
      "होटल",
      "मरम्मत",
    ],
    exams: ["NCHMCT JEE (hotel management)", "ITI admissions", "NSDC/Skill India certifications"],
    subjects: ["Any stream", "Home Science", "Chemistry (for food science)"],
    milestones: [
      {
        phase: "Now",
        steps: [
          "Practise your craft weekly and photograph every result — this becomes your portfolio.",
          "Take one free Skill India / NSDC course in your trade.",
        ],
      },
      {
        phase: "After Class 10 or 12",
        steps: [
          "IHM through NCHMCT JEE for hospitality, ITI/polytechnic for technical trades.",
          "Apprentice under a working professional — paid learning beats unpaid theory.",
        ],
      },
      {
        phase: "Getting good",
        steps: [
          "Specialise: pastry, continental, food styling, EV repair, solar installation, HVAC, beauty.",
          "Get an internationally recognised certification (City & Guilds, NSQF level 5+).",
        ],
      },
      {
        phase: "Building a living",
        steps: [
          "Hotel/cruise jobs, your own kitchen or workshop, cloud kitchen, service franchise, or overseas placement.",
        ],
      },
    ],
    resources: [
      {
        name: "Skill India Digital (NSDC)",
        url: "https://www.skillindiadigital.gov.in",
        type: "Free",
        kind: "Official",
        note: "Free government certifications in hundreds of trades, with placement support.",
      },
      {
        name: "NCHMCT — hotel management admissions",
        url: "https://nchm.gov.in",
        type: "Free",
        kind: "Official",
        note: "The official route into India's Institutes of Hotel Management.",
      },
      {
        name: "Escoffier & Rouxbe online culinary schools",
        url: "https://rouxbe.com",
        type: "Paid",
        kind: "Course",
        note: "Professional cooking technique taught properly, online.",
      },
      {
        name: "Bharat Skills — ITI course material",
        url: "https://bharatskills.gov.in",
        type: "Free",
        kind: "Course",
        note: "Every ITI trade's official syllabus, videos and question banks, free.",
      },
      {
        name: "Instagram + Google Business for your own service",
        url: "https://www.google.com/business/",
        type: "Free",
        kind: "Practice",
        note: "How trade professionals actually get customers today. Set it up early.",
      },
      ...COMMON_PRO,
    ],
  },
];

export const PATH_BY_ID: Record<string, CareerPath> = Object.fromEntries(
  PATHS.map((p) => [p.id, p]),
);

export interface PathMatch {
  path: CareerPath;
  score: number;
}

/**
 * Reads the student's own words + chosen passions and points at a specific
 * career field (Law, IAS, Doctor...), not just a broad stream.
 */
export function matchPaths(
  interests: string[],
  freeText: string,
  streamScores?: Partial<Record<StreamKey, number>>,
): PathMatch[] {
  const text = ` ${freeText.toLowerCase()} `;

  const matches = PATHS.map((path) => {
    let score = 0;

    // Their own words weigh the most — this is the box they typed in.
    path.keywords.forEach((k) => {
      if (text.includes(k.toLowerCase())) score += 26;
    });

    // Passion cards they ticked.
    path.interestIds.forEach((id) => {
      if (interests.includes(id)) score += 18;
    });

    // Gentle support from the questionnaire.
    const streamScore = streamScores?.[path.stream];
    if (typeof streamScore === "number") score += streamScore * 0.25;

    return { path, score: Math.round(score) };
  });

  return matches.sort((a, b) => b.score - a.score);
}

/** The single best field, only when the signal is real. */
export function bestPath(
  interests: string[],
  freeText: string,
  streamScores?: Partial<Record<StreamKey, number>>,
): CareerPath | null {
  const ranked = matchPaths(interests, freeText, streamScores);
  const first = ranked[0];
  if (!first) return null;
  // Needs at least one clear signal (a keyword hit or a ticked passion card).
  const hasDirectSignal =
    first.path.keywords.some((k) => ` ${freeText.toLowerCase()} `.includes(k.toLowerCase())) ||
    first.path.interestIds.some((id) => interests.includes(id));
  return hasDirectSignal ? first.path : null;
}
