// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to swap in your real details. Nothing else in
// the components needs to change for basic content updates.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Hitesh Malviya ",
  role: "Python & AI Developer",
  tagline: "AI-powered web apps for startups & small businesses. Jodhpur-based, working worldwide.",
  location: "Jodhpur, India",
  email: "hiteshmalviya06@hotmail.com",
  phone: "+91 950922217",
  resumeUrl: "/Hitesh Malviya Resume.pdf",
  socials: {
    github: "https://github.com/Hitesh750",
    linkedin: "https://linkedin.com/in/𝐇𝐢𝐭𝐞𝐬𝐡-𝐌𝐚𝐥𝐯𝐢𝐲𝐚-235129244"
  },
  availability: "Available for new projects",
};

export const codeSnippet = [
  { text: "const developer = {", color: "muted" },
  { text: "  name: 'Hitesh Malviya',", color: "ink" },
  { text: "  stack: ['Python','Agentic AI','VectorDB','n8n','Postgres'],", color: "ink" },
  { text: "  role: 'Python & AI Developer',", color: "ink" },
  { text: "  availableForHire: true,", color: "amber" },
  { text: "};", color: "muted" },
  { text: "", color: "ink" },
  { text: "export default developer;", color: "teal" },
];

export const stats = [
  { value: "2+", label: "Years building web apps" },
  { value: "7+", label: "Projects shipped" },
  { value: "10", label: "Freelance clients" },
  { value: "98%", label: "Repeat / referral rate" },
];

export const about = {
  heading: "About",
  paragraphs: [
    "I'm a Python developer who specializes in AI-powered products — from LLM integrations to full ML pipelines — with the same obsession for the details clients actually notice: fast responses, clean UI, and systems that don't fall over when the data changes.",
    "I've spent the last few years building AI features for startups and small businesses — chatbots, RAG systems, automation tools, and internal dashboards — usually working directly with founders, not through a big agency layer.",
    "Outside of client work, I contribute to a couple of open-source ML/AI tools and spend time experimenting with new models and frameworks — staying ahead of the curve so every new project starts from a stronger foundation."
  ],
};

export const skills = [
  {
    group: "Artificial Intelligence",
    items: ["Python", "Lanchain", "Langgraph", "Agentic AI", "VectorDB", "n8n", "RAG",'Finetuning', 'Prompt Engineering'],
  },
  {
    group: "Backend",
    items: ["Python", "Django", "Flask","FAST API", "PostgreSQL", "MySQL","REST API"],
  },
  {
    group: "Tooling & Ops",
    items: ["Git", "Docker", "AWS", "Vercel", "CI/CD"],
  },
];

export const projects = [
  {
    title: "HAeLO — Highcourt Legal Application",
    description:
      "A HAeLO Application for legal research and case management tool for high courts — helping legal teams search case laws, track filings, and summarize judgments faster.",
    tags: ["Python", "Flask", "PostgreSQL", "WebSockets"],
    image: "/Capture.PNG",
    liveUrl: "https://haeloapp.in/",
    },
  {
    title: "Kreedo School Management System",
    description:
      "A comprehensive school management system for handling student records, attendance, and academic performance.",
    tags: ["Python", "Django", "PostgreSQL","REST API","AWS Cloud", "Celery", "Redis","Zoho Analytics"],
    image: "/kreedo.PNG",
    liveUrl: "http://15.206.241.219/auth/login",
  },
  {
    title: "Health AI Agent",
    description:
      "An AI-powered health assistant using RAG (Retrieval-Augmented Generation) to answer medical queries with accurate, context-aware responses. Retrieves relevant information from trusted medical documents and knowledge bases before generating answers, reducing hallucinations and improving reliability for symptom checking, medication info, and general health guidance.",
    tags: ["Python", "LangChain", "RAG", "OpenAI API", "Vector DB", "FastAPI"],
    image: "/health ai.PNG",
    liveUrl: "https://emr.deepaarogya.com/auth/",
  },
  
];

export const testimonials = [
  {
    quote:
      "The HAeLO platform has significantly reduced the time we spend researching case law. Its intuitive search summaries make legal research much more efficient.",
    name: "Aditya",
    role: "Owner, HAeLO Client",
  },
  {
    quote:
      "A well-designed school management solution that simplifies attendance tracking, student information management, and academic reporting",
    name: "Praveen Kumar",
    role: "Product Lead, Kreedo Client",
  },
  {
    quote:
      "The AI assistant delivers fast, context-aware responses by retrieving information from trusted medical sources. It's a reliable tool for improving access to health information.",
    name: "Abhishek Kumar Pandey and Akash Desai",
    role: "Owner, Deepaarogya Client",
  },
];
