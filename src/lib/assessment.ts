export type StreamKey = "science" | "medical" | "commerce" | "creative" | "humanities" | "skilled";

export interface StreamInfo {
  key: StreamKey;
  name: string;
  tagline: string;
  emoji: string;
  strengths: string[];
  careers: string[];
  subjects: string[];
  roadmap: { phase: string; steps: string[] }[];
  resources: { name: string; type: "Free" | "Paid" | "Freemium"; url: string; note: string }[];
}

export interface Question {
  id: string;
  text: string;
  hindi: string;
  stream: StreamKey;
}

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    stream: "science",
    text: "I enjoy figuring out how machines, apps or gadgets work.",
    hindi: "मुझे यह समझना अच्छा लगता है कि मशीनें या ऐप कैसे काम करते हैं।",
  },
  {
    id: "q2",
    stream: "science",
    text: "Solving a hard maths or physics problem feels satisfying.",
    hindi: "कठिन गणित या भौतिकी का सवाल हल करना मुझे संतोष देता है।",
  },
  {
    id: "q3",
    stream: "science",
    text: "I like building, coding or experimenting with new things.",
    hindi: "मुझे नई चीज़ें बनाना, कोडिंग या प्रयोग करना पसंद है।",
  },
  {
    id: "q4",
    stream: "science",
    text: "I ask 'why' and 'how' about almost everything around me.",
    hindi: "मैं हर चीज़ के बारे में 'क्यों' और 'कैसे' पूछता/पूछती हूँ।",
  },

  {
    id: "q5",
    stream: "medical",
    text: "I am curious about the human body, plants or animals.",
    hindi: "मुझे शरीर, पौधों या जानवरों के बारे में जिज्ञासा है।",
  },
  {
    id: "q6",
    stream: "medical",
    text: "Helping someone who is unwell makes me feel useful.",
    hindi: "किसी बीमार की मदद करके मुझे अच्छा लगता है।",
  },
  {
    id: "q7",
    stream: "medical",
    text: "I can stay calm and careful in stressful situations.",
    hindi: "तनाव की स्थिति में भी मैं शांत रह सकता/सकती हूँ।",
  },
  {
    id: "q8",
    stream: "medical",
    text: "I don't mind long study hours if the work saves lives.",
    hindi: "अगर काम से जान बचती हो तो लंबी पढ़ाई मुझे मंज़ूर है।",
  },

  {
    id: "q9",
    stream: "commerce",
    text: "I like tracking money, deals, prices or business news.",
    hindi: "मुझे पैसे, सौदे, कीमतों या बिज़नेस खबरों में रुचि है।",
  },
  {
    id: "q10",
    stream: "commerce",
    text: "I often think of ideas to sell something or start a venture.",
    hindi: "मैं अक्सर कुछ बेचने या व्यवसाय शुरू करने के विचार सोचता/सोचती हूँ।",
  },
  {
    id: "q11",
    stream: "commerce",
    text: "I am organised with numbers, records and planning.",
    hindi: "मैं संख्याओं, रिकॉर्ड और योजना में व्यवस्थित हूँ।",
  },
  {
    id: "q12",
    stream: "commerce",
    text: "I can convince people and enjoy negotiating.",
    hindi: "मैं लोगों को समझा सकता/सकती हूँ और मोलभाव में मज़ा आता है।",
  },

  {
    id: "q13",
    stream: "creative",
    text: "I love drawing, design, music, dance, video or writing.",
    hindi: "मुझे चित्रकला, डिज़ाइन, संगीत, नृत्य, वीडियो या लेखन पसंद है।",
  },
  {
    id: "q14",
    stream: "creative",
    text: "People say my ideas are original and imaginative.",
    hindi: "लोग कहते हैं कि मेरे विचार अनोखे और कल्पनाशील हैं।",
  },
  {
    id: "q15",
    stream: "creative",
    text: "I notice colours, aesthetics and details others miss.",
    hindi: "मैं रंग, सौंदर्य और बारीकियाँ नोटिस करता/करती हूँ।",
  },
  {
    id: "q16",
    stream: "creative",
    text: "I would happily spend hours perfecting something I made.",
    hindi: "अपनी बनाई चीज़ को बेहतर करने में मैं घंटों लगा सकता/सकती हूँ।",
  },

  {
    id: "q17",
    stream: "humanities",
    text: "I enjoy history, politics, psychology or social issues.",
    hindi: "मुझे इतिहास, राजनीति, मनोविज्ञान या सामाजिक मुद्दे पसंद हैं।",
  },
  {
    id: "q18",
    stream: "humanities",
    text: "Friends come to me to share their problems.",
    hindi: "दोस्त अपनी परेशानियाँ मुझसे साझा करते हैं।",
  },
  {
    id: "q19",
    stream: "humanities",
    text: "I express myself well in speaking or writing.",
    hindi: "मैं बोलकर या लिखकर अच्छे से खुद को व्यक्त कर पाता/पाती हूँ।",
  },
  {
    id: "q20",
    stream: "humanities",
    text: "I want a career that changes society for the better.",
    hindi: "मैं ऐसा करियर चाहता/चाहती हूँ जो समाज को बेहतर बनाए।",
  },

  {
    id: "q21",
    stream: "skilled",
    text: "I learn faster by doing with my hands than by reading.",
    hindi: "पढ़ने से ज़्यादा मैं करके तेज़ी से सीखता/सीखती हूँ।",
  },
  {
    id: "q22",
    stream: "skilled",
    text: "Sports, fitness, travel or outdoor work excites me.",
    hindi: "खेल, फिटनेस, यात्रा या बाहरी काम मुझे उत्साहित करता है।",
  },
  {
    id: "q23",
    stream: "skilled",
    text: "I like fixing, cooking, repairing or making real objects.",
    hindi: "मुझे मरम्मत, खाना बनाना या असली चीज़ें बनाना पसंद है।",
  },
  {
    id: "q24",
    stream: "skilled",
    text: "I prefer a job with visible results over a desk job.",
    hindi: "मुझे डेस्क जॉब से ज़्यादा दिखने वाले नतीजों का काम पसंद है।",
  },
];

export const STREAMS: Record<StreamKey, StreamInfo> = {
  science: {
    key: "science",
    name: "Science, Technology & Engineering",
    tagline: "You are a builder of systems — the person who turns 'what if' into 'it works'.",
    emoji: "🛠️",
    strengths: ["Logical reasoning", "Problem solving", "Curiosity", "Patience with detail"],
    subjects: ["Physics", "Chemistry", "Mathematics", "Computer Science"],
    careers: [
      "Software Engineer / AI Engineer",
      "Data Scientist",
      "Robotics or Mechanical Engineer",
      "Cybersecurity Analyst",
      "Space / Defence Research (ISRO, DRDO)",
      "Product Manager (Tech)",
    ],
    roadmap: [
      {
        phase: "Class 9-10 (Explore)",
        steps: [
          "Keep Maths & Science strong",
          "Learn typing + basic Python on free platforms",
          "Join a school science / robotics club",
          "Build one tiny project every month",
        ],
      },
      {
        phase: "Class 11-12 (Focus)",
        steps: [
          "Take PCM (add CS if available)",
          "Prepare for JEE / CUET / state CETs",
          "Build a GitHub profile with 3 small projects",
          "Attend online hackathons for teens",
        ],
      },
      {
        phase: "College (Deepen)",
        steps: [
          "B.Tech / BSc CS / BS Data Science (IIT Madras online is affordable)",
          "Do 2 internships before final year",
          "Contribute to open source",
          "Learn one specialisation deeply: AI, cloud, or embedded",
        ],
      },
      {
        phase: "First 3 years of work",
        steps: [
          "Join a product company or a funded startup",
          "Ship measurable work, keep a portfolio",
          "Mentor juniors, speak at meetups",
          "Decide: deep tech expert, founder, or research",
        ],
      },
    ],
    resources: [
      {
        name: "NPTEL / SWAYAM",
        type: "Free",
        url: "https://swayam.gov.in",
        note: "Government courses by IIT/IISc professors, with certificates.",
      },
      {
        name: "freeCodeCamp",
        type: "Free",
        url: "https://www.freecodecamp.org",
        note: "Full coding curriculum, zero cost, project based.",
      },
      {
        name: "CS50x by Harvard",
        type: "Free",
        url: "https://cs50.harvard.edu/x/",
        note: "The best beginner computer science course in the world.",
      },
      {
        name: "Khan Academy (Maths & Physics)",
        type: "Free",
        url: "https://www.khanacademy.org",
        note: "Also available in Hindi.",
      },
      {
        name: "IIT Madras BS in Data Science",
        type: "Paid",
        url: "https://study.iitm.ac.in",
        note: "Online degree, entry without JEE, fees by income slab.",
      },
    ],
  },
  medical: {
    key: "medical",
    name: "Medicine, Life Sciences & Care",
    tagline: "You are a healer — steady hands and a heart that notices who needs help.",
    emoji: "🩺",
    strengths: ["Empathy", "Observation", "Discipline", "Resilience"],
    subjects: ["Biology", "Chemistry", "Physics", "Psychology"],
    careers: [
      "Doctor (MBBS), Surgeon",
      "Nurse / Paramedic / Physiotherapist",
      "Biotechnologist or Genetic Researcher",
      "Nutritionist / Sports Physiologist",
      "Clinical Psychologist",
      "Pharmacist / Public Health Officer",
    ],
    roadmap: [
      {
        phase: "Class 9-10 (Explore)",
        steps: [
          "Strong Biology + Chemistry basics",
          "Volunteer at a health camp or NGO",
          "Read about the human body daily for 15 minutes",
          "Build study stamina: 2 focused hours a day",
        ],
      },
      {
        phase: "Class 11-12 (Focus)",
        steps: [
          "Take PCB",
          "Start NEET preparation early with NCERT as the base",
          "Track weak chapters in a notebook",
          "Also research nursing, physio, biotech as strong backups",
        ],
      },
      {
        phase: "College",
        steps: [
          "MBBS / BDS / BSc Nursing / BPT / BSc Biotech",
          "Clinical exposure from year one",
          "Pick a specialisation by internship year",
          "Learn research writing",
        ],
      },
      {
        phase: "Career",
        steps: [
          "PG entrance (NEET-PG) or job in hospital/lab",
          "Consider rural service — huge impact and experience",
          "Build a patient-first reputation",
          "Optionally teach or open your own clinic",
        ],
      },
    ],
    resources: [
      {
        name: "NCERT Biology (official PDFs)",
        type: "Free",
        url: "https://ncert.nic.in/textbook.php",
        note: "The single most important NEET resource.",
      },
      {
        name: "Khan Academy Medicine",
        type: "Free",
        url: "https://www.khanacademy.org/science/health-and-medicine",
        note: "Clear videos on body systems.",
      },
      {
        name: "Osmosis YouTube",
        type: "Free",
        url: "https://www.youtube.com/@osmosis",
        note: "Visual medical explanations.",
      },
      {
        name: "Coursera Public Health (audit)",
        type: "Freemium",
        url: "https://www.coursera.org",
        note: "Audit courses free; pay only for certificate.",
      },
      {
        name: "NEET official info (NTA)",
        type: "Free",
        url: "https://neet.nta.nic.in",
        note: "Exam pattern, syllabus, dates.",
      },
    ],
  },
  commerce: {
    key: "commerce",
    name: "Commerce, Business & Entrepreneurship",
    tagline: "You are a value creator — you see opportunity where others see routine.",
    emoji: "📈",
    strengths: ["Numeracy", "Persuasion", "Planning", "Risk sense"],
    subjects: ["Accountancy", "Business Studies", "Economics", "Maths"],
    careers: [
      "Chartered Accountant (CA) / CS / CMA",
      "Investment Banker / Financial Analyst",
      "Founder / Startup Operator",
      "Digital Marketer / Growth Manager",
      "Economist or Policy Analyst",
      "Civil Services (IAS/IRS) via any stream",
    ],
    roadmap: [
      {
        phase: "Class 9-10 (Explore)",
        steps: [
          "Track your own pocket money like a business",
          "Sell something small online or offline once",
          "Read one business news summary daily",
          "Learn spreadsheets",
        ],
      },
      {
        phase: "Class 11-12 (Focus)",
        steps: [
          "Commerce with Maths keeps every door open",
          "Start CA Foundation if CA is the goal",
          "Prepare for CUET / IPMAT / NPAT if you want top B-schools",
          "Run a real micro-project: reselling, events, content",
        ],
      },
      {
        phase: "College",
        steps: [
          "B.Com (H) / BBA / BMS / Economics (H) / IPM at IIM",
          "Get 2 internships in finance, marketing or ops",
          "Learn Excel, SQL and basic financial modelling",
          "Build a network — clubs, competitions, LinkedIn",
        ],
      },
      {
        phase: "Career",
        steps: [
          "Join a firm to learn the craft with someone else's money",
          "Save runway, then build your own venture",
          "Master one money skill deeply: valuation, growth, or supply chain",
        ],
      },
    ],
    resources: [
      {
        name: "ICAI Board of Studies",
        type: "Free",
        url: "https://boslive.icai.org",
        note: "Official CA study material and classes.",
      },
      {
        name: "Zerodha Varsity",
        type: "Free",
        url: "https://zerodha.com/varsity/",
        note: "Best free Indian markets & finance course.",
      },
      {
        name: "Google Digital Garage",
        type: "Free",
        url: "https://learndigital.withgoogle.com/digitalgarage",
        note: "Free certified digital marketing course.",
      },
      {
        name: "CFI Financial Modelling",
        type: "Paid",
        url: "https://corporatefinanceinstitute.com",
        note: "Job-grade finance skills.",
      },
      {
        name: "Y Combinator Startup Library",
        type: "Free",
        url: "https://www.ycombinator.com/library",
        note: "How real founders build companies.",
      },
    ],
  },
  creative: {
    key: "creative",
    name: "Creative Arts, Design & Media",
    tagline: "You are a maker of feeling — you turn imagination into something people can see.",
    emoji: "🎨",
    strengths: ["Imagination", "Aesthetic sense", "Storytelling", "Craft obsession"],
    subjects: ["Fine Arts", "Design", "English", "Media Studies"],
    careers: [
      "UI/UX or Product Designer",
      "Animator / VFX / Game Artist",
      "Filmmaker, Editor, Content Creator",
      "Fashion or Interior Designer",
      "Musician / Performer",
      "Brand & Communication Designer",
    ],
    roadmap: [
      {
        phase: "Class 9-10 (Explore)",
        steps: [
          "Make something small every single week",
          "Start a portfolio folder (digital + physical)",
          "Learn one tool free: Canva, Figma, Blender, CapCut",
          "Study 3 artists you admire and copy to learn",
        ],
      },
      {
        phase: "Class 11-12 (Focus)",
        steps: [
          "Any stream works — keep marks decent",
          "Prepare for NID / NIFT / UCEED / CEED",
          "Build a 10-piece portfolio",
          "Take one paid freelance job, however small",
        ],
      },
      {
        phase: "College",
        steps: [
          "B.Des / BFA / Mass Comm / Animation",
          "Intern with a studio or agency",
          "Publish work publicly every month",
          "Find your niche and signature style",
        ],
      },
      {
        phase: "Career",
        steps: [
          "Studio job or freelance clients",
          "Charge properly — creativity is a business",
          "Build audience: Behance, Dribbble, Instagram, YouTube",
          "Grow to art director, studio owner or independent artist",
        ],
      },
    ],
    resources: [
      {
        name: "Figma Learn",
        type: "Free",
        url: "https://help.figma.com/hc/en-us/categories/360002051613",
        note: "Learn product design with the industry tool.",
      },
      {
        name: "Blender Guru (YouTube)",
        type: "Free",
        url: "https://www.youtube.com/@blenderguru",
        note: "World-class free 3D training.",
      },
      {
        name: "Google UX Design Certificate",
        type: "Paid",
        url: "https://grow.google/certificates/ux-design/",
        note: "Financial aid available.",
      },
      {
        name: "NID / NIFT official",
        type: "Free",
        url: "https://admissions.nid.edu",
        note: "Entrance pattern and past papers.",
      },
      {
        name: "Domestika / Skillshare",
        type: "Paid",
        url: "https://www.domestika.org",
        note: "Affordable project-based creative courses.",
      },
    ],
  },
  humanities: {
    key: "humanities",
    name: "Humanities, Law & Social Impact",
    tagline: "You are a voice for people — you understand society and want to fix it.",
    emoji: "⚖️",
    strengths: ["Empathy", "Communication", "Critical thinking", "Sense of justice"],
    subjects: ["History", "Political Science", "Psychology", "Sociology", "English"],
    careers: [
      "Lawyer / Judge (CLAT → NLU)",
      "IAS / IPS / IFS Civil Servant",
      "Journalist / Author / Documentary Maker",
      "Psychologist / Counsellor",
      "Teacher / Professor / EdTech Creator",
      "NGO Leader, Policy Researcher",
    ],
    roadmap: [
      {
        phase: "Class 9-10 (Explore)",
        steps: [
          "Read one newspaper editorial daily",
          "Join debate / MUN / school magazine",
          "Write 300 words a week on any issue",
          "Volunteer somewhere real",
        ],
      },
      {
        phase: "Class 11-12 (Focus)",
        steps: [
          "Humanities with Psychology / Pol. Science",
          "Prepare CLAT or CUET",
          "Keep a current-affairs notebook",
          "Start a blog, podcast or newsletter",
        ],
      },
      {
        phase: "College",
        steps: [
          "BA LLB / BA (H) Pol Sci, Psych, Eco / Mass Comm",
          "Internship with a lawyer, NGO or media house",
          "Begin UPSC foundation in year 2 if that's the dream",
          "Learn research and data basics",
        ],
      },
      {
        phase: "Career",
        steps: [
          "Litigation, corporate law, civil services, media or research",
          "Build public credibility through published work",
          "Specialise: constitutional law, mental health, policy, climate",
        ],
      },
    ],
    resources: [
      {
        name: "NCERT Political Science & History",
        type: "Free",
        url: "https://ncert.nic.in/textbook.php",
        note: "Base for CLAT, CUET and UPSC.",
      },
      {
        name: "PIB & Yojana",
        type: "Free",
        url: "https://www.pib.gov.in",
        note: "Reliable current affairs for civil services.",
      },
      {
        name: "Legal Bites / LawSikho blog",
        type: "Free",
        url: "https://www.legalbites.in",
        note: "Law fundamentals for beginners.",
      },
      {
        name: "Yale Psychology (Coursera audit)",
        type: "Freemium",
        url: "https://www.coursera.org/learn/the-science-of-well-being",
        note: "Free to audit, world-class.",
      },
      {
        name: "Unacademy / PW free UPSC lectures",
        type: "Freemium",
        url: "https://www.youtube.com",
        note: "Plenty of full free playlists on YouTube.",
      },
    ],
  },
  skilled: {
    key: "skilled",
    name: "Applied Skills, Sports & Modern Trades",
    tagline: "You learn by doing — your hands and instincts are your superpower.",
    emoji: "⚡",
    strengths: ["Practical intelligence", "Stamina", "Coordination", "Grit"],
    subjects: ["Vocational subjects", "Physical Education", "Applied Science"],
    careers: [
      "Athlete / Coach / Sports Physio",
      "Chef & Hospitality Professional",
      "Pilot / Merchant Navy / Defence Forces",
      "Electrician, Technician, Drone Operator, EV Mechanic",
      "Travel & Adventure Entrepreneur",
      "Skilled Trades abroad (high demand, high pay)",
    ],
    roadmap: [
      {
        phase: "Class 9-10 (Explore)",
        steps: [
          "Pick one skill and practise 45 min daily",
          "Join a local academy, gym or ITI taster course",
          "Shadow a professional for a day",
          "Keep fitness and discipline high",
        ],
      },
      {
        phase: "Class 11-12 (Focus)",
        steps: [
          "Any stream + a vocational/skill certificate",
          "Compete at district or state level if sports",
          "Explore NDA, NIOS vocational, ITI, IHM entrances",
          "Get a first-aid and communication certificate",
        ],
      },
      {
        phase: "After school",
        steps: [
          "ITI / Polytechnic / IHM / Sports Authority academy / Flying school",
          "Apprenticeship under a master",
          "Build a client or performance record",
          "Learn business basics to work independently",
        ],
      },
      {
        phase: "Career",
        steps: [
          "Get certified — certification multiplies your rate",
          "Consider overseas skilled-worker routes",
          "Train juniors, then run your own unit or academy",
        ],
      },
    ],
    resources: [
      {
        name: "Skill India Digital",
        type: "Free",
        url: "https://www.skillindiadigital.gov.in",
        note: "Government certified skill courses across trades.",
      },
      {
        name: "NIOS Vocational",
        type: "Free",
        url: "https://www.nios.ac.in",
        note: "Flexible schooling + job skills together.",
      },
      {
        name: "Khelo India",
        type: "Free",
        url: "https://kheloindia.gov.in",
        note: "Sports talent scouting and scholarships.",
      },
      {
        name: "IHM / NCHMCT JEE",
        type: "Free",
        url: "https://nchmjee.nta.nic.in",
        note: "Entry into hotel management.",
      },
      {
        name: "Indian Air Force / NDA",
        type: "Free",
        url: "https://joinindianarmy.nic.in",
        note: "Defence career pathways after Class 12.",
      },
    ],
  },
};

export const STREAM_ORDER: StreamKey[] = [
  "science",
  "medical",
  "commerce",
  "creative",
  "humanities",
  "skilled",
];

export interface AssessmentResult {
  name: string;
  grade: string;
  dream: string;
  loves: string;
  struggles: string;
  interests?: string[];
  scores: Record<StreamKey, number>;
  top: StreamKey;
  second: StreamKey;
  createdAt: string;
}

export interface InterestOption {
  id: string;
  label: string;
  hindi: string;
  emoji: string;
  stream: StreamKey;
}

/** Direct passion picker — what the student says they love counts more than a scale question. */
export const INTERESTS: InterestOption[] = [
  {
    id: "i-business",
    label: "Business, startups & money",
    hindi: "बिज़नेस, स्टार्टअप और पैसा",
    emoji: "📈",
    stream: "commerce",
  },
  {
    id: "i-marketing",
    label: "Selling, marketing & brands",
    hindi: "बिक्री, मार्केटिंग और ब्रांड",
    emoji: "🛍️",
    stream: "commerce",
  },
  {
    id: "i-finance",
    label: "Accounts, shares & finance",
    hindi: "अकाउंट्स, शेयर और फाइनेंस",
    emoji: "💹",
    stream: "commerce",
  },
  {
    id: "i-tech",
    label: "Coding, AI & gadgets",
    hindi: "कोडिंग, एआई और गैजेट्स",
    emoji: "💻",
    stream: "science",
  },
  {
    id: "i-engineering",
    label: "Machines, space & engineering",
    hindi: "मशीनें, अंतरिक्ष और इंजीनियरिंग",
    emoji: "🛰️",
    stream: "science",
  },
  {
    id: "i-health",
    label: "Doctor, health & the human body",
    hindi: "डॉक्टर, स्वास्थ्य और शरीर",
    emoji: "🩺",
    stream: "medical",
  },
  {
    id: "i-bio",
    label: "Biology, plants & animals",
    hindi: "जीव विज्ञान, पौधे और जानवर",
    emoji: "🌿",
    stream: "medical",
  },
  {
    id: "i-design",
    label: "Design, art & fashion",
    hindi: "डिज़ाइन, कला और फैशन",
    emoji: "🎨",
    stream: "creative",
  },
  {
    id: "i-media",
    label: "Films, music & content creation",
    hindi: "फ़िल्में, संगीत और कंटेंट",
    emoji: "🎬",
    stream: "creative",
  },
  {
    id: "i-law",
    label: "Law, politics & civil services",
    hindi: "कानून, राजनीति और सिविल सेवा",
    emoji: "⚖️",
    stream: "humanities",
  },
  {
    id: "i-people",
    label: "Psychology, teaching & helping people",
    hindi: "मनोविज्ञान, शिक्षण और मदद",
    emoji: "🫶",
    stream: "humanities",
  },
  {
    id: "i-sports",
    label: "Sports, fitness & outdoors",
    hindi: "खेल, फिटनेस और बाहरी काम",
    emoji: "🏅",
    stream: "skilled",
  },
  {
    id: "i-hands",
    label: "Cooking, repairing & hands-on work",
    hindi: "खाना बनाना, मरम्मत और हाथ का काम",
    emoji: "🔧",
    stream: "skilled",
  },
  {
    id: "i-travel",
    label: "Pilot, defence & travel",
    hindi: "पायलट, रक्षा और यात्रा",
    emoji: "✈️",
    stream: "skilled",
  },
];

const KEYWORDS: Record<StreamKey, string[]> = {
  commerce: [
    "business",
    "startup",
    "entrepreneur",
    "founder",
    "shop",
    "sell",
    "selling",
    "money",
    "finance",
    "market",
    "marketing",
    "trade",
    "trading",
    "shares",
    "stock",
    "ca ",
    "accounts",
    "economics",
    "bank",
    "व्यापार",
    "बिज़नेस",
    "पैसा",
    "दुकान",
  ],
  science: [
    "code",
    "coding",
    "program",
    "software",
    "computer",
    "app",
    "ai",
    "robot",
    "engineer",
    "physics",
    "maths",
    "math",
    "space",
    "tech",
    "गणित",
    "कंप्यूटर",
    "इंजीनियर",
  ],
  medical: [
    "doctor",
    "medical",
    "neet",
    "mbbs",
    "biology",
    "nurse",
    "hospital",
    "health",
    "surgeon",
    "डॉक्टर",
    "जीव",
  ],
  creative: [
    "design",
    "art",
    "draw",
    "paint",
    "music",
    "dance",
    "film",
    "video",
    "edit",
    "fashion",
    "photo",
    "write",
    "animation",
    "कला",
    "डिज़ाइन",
    "संगीत",
  ],
  humanities: [
    "law",
    "lawyer",
    "ias",
    "upsc",
    "civil service",
    "politics",
    "history",
    "psycholog",
    "teach",
    "journalis",
    "social",
    "कानून",
    "इतिहास",
    "शिक्षक",
  ],
  skilled: [
    "sport",
    "cricket",
    "football",
    "gym",
    "fitness",
    "pilot",
    "army",
    "navy",
    "defence",
    "chef",
    "cook",
    "repair",
    "mechanic",
    "travel",
    "खेल",
    "शेफ",
  ],
};

export function scoreAnswers(
  answers: Record<string, number>,
  interests: string[] = [],
  freeText = "",
) {
  const totals = {} as Record<StreamKey, number>;
  const counts = {} as Record<StreamKey, number>;
  STREAM_ORDER.forEach((s) => {
    totals[s] = 0;
    counts[s] = 0;
  });
  QUESTIONS.forEach((q) => {
    const v = answers[q.id] ?? 3;
    totals[q.stream] += v;
    counts[q.stream] += 1;
  });

  const scores = {} as Record<StreamKey, number>;
  STREAM_ORDER.forEach((s) => {
    scores[s] = Math.round(((totals[s]! - counts[s]!) / (counts[s]! * 4)) * 100);
  });

  // Which streams did the student actually point at? (passion cards + their own words)
  const matched = {} as Record<StreamKey, number>;
  STREAM_ORDER.forEach((s) => {
    matched[s] = 0;
  });

  // A stream the student explicitly chose as a passion outweighs a scale answer.
  interests.forEach((id) => {
    const opt = INTERESTS.find((i) => i.id === id);
    if (opt) matched[opt.stream] += 20;
  });

  // Words in their own dream / loves answers add a smaller nudge.
  const text = freeText.toLowerCase();
  if (text.trim()) {
    STREAM_ORDER.forEach((s) => {
      const hits = KEYWORDS[s].filter((k) => text.includes(k)).length;
      if (hits) matched[s] += Math.min(14, hits * 7);
    });
  }

  const anyMatch = STREAM_ORDER.some((s) => matched[s]! > 0);

  STREAM_ORDER.forEach((s) => {
    if (anyMatch && matched[s]! === 0) {
      // Only the streams that match their interest go up. Everything else is
      // pulled back so a business-minded student never sees Science next to Commerce.
      scores[s] = Math.round(Math.min(scores[s]!, 55) * 0.6);
    } else {
      scores[s] = scores[s]! + matched[s]!;
    }
    scores[s] = Math.max(0, Math.min(100, scores[s]!));
  });

  const ranked = [...STREAM_ORDER].sort((a, b) => scores[b]! - scores[a]!);
  return { scores, top: ranked[0]!, second: ranked[1]! };
}

const STORAGE_KEY = "careernexa.result";
const HISTORY_KEY = "careernexa.history";

export function saveResult(result: AssessmentResult) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    const history = loadHistory();
    localStorage.setItem(HISTORY_KEY, JSON.stringify([result, ...history].slice(0, 20)));
  } catch {
    /* ignore */
  }
}

export function loadResult(): AssessmentResult | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AssessmentResult) : null;
  } catch {
    return null;
  }
}

/** Every assessment the student has ever taken, newest first. */
export function loadHistory(): AssessmentResult[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const list = raw ? (JSON.parse(raw) as AssessmentResult[]) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function makeActive(result: AssessmentResult) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
  } catch {
    /* ignore */
  }
}

export function deleteFromHistory(createdAt: string) {
  try {
    const list = loadHistory().filter((r) => r.createdAt !== createdAt);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
  } catch {
    /* ignore */
  }
}
