// Portfolio data — edit freely. Templates use these arrays.
window.PORTFOLIO_DATA = {
  identity: {
    name: "Ali Amin",
    role: "Creative Strategist & AI Engineer",
    location: "Rawalpindi, Pakistan · Remote worldwide",
    headline: "I build AI systems that quietly do the work of 5 people.",
    sub: "4+ years shipping production AI, automations, and full-stack web for international clients. I also teach — hundreds of people have learned how to actually use AI from me.",
    email: "aliameen.co@gmail.com",
    youtube: "https://www.youtube.com/@AgenticAli",
    linkedin: "https://www.linkedin.com/in/aliamin2001/",
    github: "https://github.com/aliameenco-creator",
    cv: "assets/Ali-Amin-CV.pdf",
    photo: "assets/ali.png",
  },

  // Marquee tickers
  marquee: [
    "n8n", "Claude", "Cursor", "OpenAI", "Supabase", "Next.js",
    "Shopify", "WordPress", "After Effects", "Figma", "WhisperX", "LangChain",
    "Vercel", "Premiere Pro", "MidJourney", "Zapier", "Python", "TypeScript"
  ],

  // AI AUTOMATIONS — n8n workflows, agents, chatbots
  automations: [
    {
      id: "ai-video-pipeline",
      title: "AI Video Editing Pipeline",
      tagline: "Local Python pipeline that replaces $300/mo SaaS tools",
      stack: ["Python", "WhisperX", "FFmpeg", "Local LLM"],
      metric: { value: "8h → 12min", label: "rough cut time" },
      summary: "Detects silences, smart-cuts B-roll, enhances audio, and exports broadcast-ready masters. Runs entirely on local hardware.",
      problem: "Editors burning a full day per video on cuts and cleanup. SaaS alternatives leak data and cost a fortune at scale.",
      solution: "Built a Python pipeline using WhisperX for word-level transcription, scene-detect for cut points, and a local LLM agent for narrative restructuring. Wraps a CLI + web UI for non-technical users.",
      result: "20+ hours/week recovered. Replaced three paid tools. Pipeline now runs on a single workstation in under 15 minutes per 1-hour source video.",
    },
    {
      id: "n8n-cart-recovery",
      title: "Abandoned Cart Recovery Engine",
      tagline: "n8n + Klaviyo + Claude for behavioural emails",
      stack: ["n8n", "Klaviyo", "Claude API", "Shopify"],
      metric: { value: "$24K", label: "recovered in 90 days" },
      summary: "Multi-step n8n flow that scores carts, generates personal copy with Claude, and routes through Klaviyo on optimal timing.",
      problem: "E-commerce client losing 70%+ of carts. Generic recovery emails were converting at <2%.",
      solution: "Built an n8n DAG: Shopify webhook → cart enrichment → Claude generates personal subject + body referencing the actual product → Klaviyo schedules across 3 windows. A/B harness baked in.",
      result: "Recovered $24K in the first quarter. Open rates 52%, click-through 18%, conversion 11% — 5x baseline.",
      images: ["assets/portfolio/auto-lead-scraper.png"],
    },
    {
      id: "custom-chatbot",
      title: "Custom Chatbot Development",
      tagline: "RAG over docs + Slack handoff",
      stack: ["Claude API", "Supabase", "n8n", "LangChain"],
      metric: { value: "73%", label: "tickets auto-resolved" },
      summary: "Embeds client docs into Supabase pgvector and serves a Claude-powered widget that escalates to humans only when truly stuck.",
      problem: "Client supporting multiple SaaS products with one overworked support lead.",
      solution: "Built a custom chatbot service tuned to the client's knowledge base. Claude answers from retrieved chunks, posts confidence scores to Slack when uncertain, and learns from agent corrections.",
      result: "Resolution rate climbed to 73% over 6 weeks. First-response time dropped from 4h to 12s. Support lead now manages exceptions only.",
    },
    {
      id: "content-engine",
      title: "Daily Content Engine",
      tagline: "Idea → script → shorts, fully automated",
      stack: ["n8n", "OpenAI", "ElevenLabs", "FFmpeg"],
      metric: { value: "30/mo", label: "shorts produced" },
      summary: "Trends scraper feeds a writer agent, voice synthesis, and an editor that assembles vertical shorts. Human approves, system schedules.",
      problem: "Creator wanted to ship daily but couldn't sustain the pace solo.",
      solution: "n8n watches niche subreddits + Twitter, scores topic momentum, drafts 3 angles. Approved scripts route to ElevenLabs and a stock-footage assembler. Final cut goes to Buffer.",
      result: "30 shorts/month with 25 minutes of human time. Channel grew 4x in first 60 days.",
      images: ["assets/portfolio/auto-social-gen.png"],
    },
  ],

  // WEB DEVELOPMENT — sites, apps
  web: [
    {
      id: "remotelyavailable",
      title: "Remotely Available",
      tagline: "AI automation agency — full marketing site",
      link: "https://remotelyavailable.com",
      stack: ["Next.js", "Tailwind", "Framer Motion", "Vercel"],
      metric: { value: "Live", label: "remotelyavailable.com" },
      summary: "Full marketing site for an AI automation agency: hero, services, case studies, and contact funnel. Built for fast iteration and high-converting layout.",
      problem: "Agency needed a credible, conversion-focused web presence to back outbound and content efforts.",
      solution: "Next.js + Tailwind build with custom motion, a clean services taxonomy, and a tight contact funnel. Deployed on Vercel with edge caching.",
      result: "Live at remotelyavailable.com. Loads sub-1s, scales for paid traffic, and is the agency's primary conversion surface.",
      images: ["portfolio images/website/screencapture-remotelyavailable-2026-05-04-21_14_30.png"],
    },
    {
      id: "ecommerce-platform",
      title: "Custom E-Commerce Platform",
      tagline: "Shopify alternative, 15 modules",
      link: "https://nafay3dx-alibai.vercel.app",
      stack: ["Next.js", "Supabase", "Stripe", "Vercel"],
      metric: { value: "15", label: "modules shipped" },
      summary: "Headless commerce platform with full DB schema, agentic design-review loop, and modular checkout. Built for clients who outgrew SaaS.",
      problem: "Client paying Shopify Plus + a forest of apps. Wanted ownership, custom checkout, and the freedom to build weird things.",
      solution: "Next.js + Supabase stack with 15 isolated modules (catalog, cart, checkout, fulfillment, reviews, loyalty, etc.). Agentic loop where Claude reviews PRs against the design system before merge.",
      result: "Migrated. Cut SaaS bill by 80%. Custom features the client had been waiting 2 years for shipped in weeks.",
      images: ["portfolio images/website/screencapture-nafay3dx-alibai-vercel-app-2026-05-04-21_15_01.png"],
    },
    {
      id: "one-day-site",
      title: "One-Day Marketing Site",
      tagline: "Brand brief at 9am, live by midnight",
      link: "https://techpakgoc-frontend.vercel.app",
      stack: ["Next.js", "Framer Motion", "Vercel"],
      metric: { value: "<24h", label: "brief to live" },
      summary: "A repeatable framework for shipping a polished marketing site in a single day using AI-assisted dev tools.",
      problem: "Founders need a credible web presence yesterday. Agency timelines (4–6 weeks) don't fit.",
      solution: "Templated component library, AI-assisted copy & layout pass with Cursor, and a deploy pipeline tuned for first-keystroke-to-domain in under an hour.",
      result: "Shipped 12+ sites this way. Founders go from PDF brief to a live, fast, accessible site in one working day.",
      images: ["portfolio images/website/screencapture-techpakgoc-frontend-vercel-app-2026-05-04-21_13_39.png"],
    },
  ],

  // GRAPHIC DESIGN
  design: [
    {
      id: "brand-1",
      title: "Brand identity — Stealth Fintech",
      tagline: "Logo, type system, ad templates",
      tools: ["Illustrator", "Figma"],
      summary: "Full visual identity for a fintech in stealth: monogram, typography pairings, motion lockup, and a 30-asset social ad system.",
      palette: ["#0a1230", "#7df9ff", "#f5f1e8", "#1a2150"],
      images: ["assets/portfolio/design-1.png", "assets/portfolio/design-2.png"],
    },
    {
      id: "brand-2",
      title: "E-commerce campaign artwork",
      tagline: "Meta + TikTok creatives",
      tools: ["Photoshop", "MidJourney", "Figma"],
      summary: "30+ ad creatives across Meta and TikTok for a DTC brand. Mix of photography retouching, AI-generated environments, and motion variants.",
      palette: ["#1d1d1f", "#f97316", "#fef3c7", "#7c2d12"],
      images: ["assets/portfolio/design-3.png", "assets/portfolio/design-4.png"],
    },
    {
      id: "brand-3",
      title: "YouTube channel system",
      tagline: "Thumbnails, lower-thirds, packaging",
      tools: ["Photoshop", "After Effects"],
      summary: "Recurring thumbnail framework and motion package for an AI education channel. Built for repeatability — designed once, edited weekly.",
      palette: ["#06091a", "#a78bfa", "#fde047", "#f5f1e8"],
      images: ["assets/portfolio/design-5.png", "assets/portfolio/design-6.png"],
    },
    {
      id: "brand-4",
      title: "Print collateral",
      tagline: "Cards, banners, proposals",
      tools: ["Illustrator", "InDesign"],
      summary: "Print-ready system for a B2B services agency. Business cards, branded proposals, exhibition banners.",
      palette: ["#0c1a2b", "#dc2626", "#fef2f2", "#1e293b"],
      images: ["assets/portfolio/design-7.png"],
    },
    {
      id: "brand-5",
      title: "AI-generated key art",
      tagline: "MidJourney + retouching",
      tools: ["MidJourney", "Photoshop"],
      summary: "Hero key-art series for product launches. Heavy on prompt engineering, light hand-retouching for brand fidelity.",
      palette: ["#1a0d2e", "#ec4899", "#fbbf24", "#0c0a1f"],
      images: ["assets/portfolio/design-8.png"],
    },
    {
      id: "brand-6",
      title: "Motion brand package",
      tagline: "Logo reveals, lower-thirds, transitions",
      tools: ["After Effects", "Illustrator"],
      summary: "Editable AE templates for in-house teams: logo lockups, lower-thirds, scene transitions, end cards.",
      palette: ["#0d1330", "#22d3ee", "#fafafa", "#312e81"],
      images: ["assets/portfolio/design-9.png"],
    },
  ],

  // VIDEO / MOTION
  video: [
    {
      id: "v1",
      title: "Product launch film",
      duration: "1:24",
      tagline: "Premiere · After Effects · Color",
      summary: "Cinematic launch piece with kinetic typography and AI-generated B-roll. Cut and graded end-to-end.",
    },
    {
      id: "v2",
      title: "AI-generated commercial",
      duration: "0:30",
      tagline: "Kling · Runway · MidJourney",
      summary: "30-second spot composed entirely from AI-generated shots. Director's cut compositing in After Effects.",
    },
    {
      id: "v3",
      title: "2D explainer animation",
      duration: "2:10",
      tagline: "After Effects · Illustrator",
      summary: "Animated explainer for a SaaS onboarding flow. Character rigs, scene transitions, voiceover sync.",
    },
    {
      id: "v4",
      title: "Social ad cutdowns",
      duration: "0:06–0:30",
      tagline: "Premiere · CapCut",
      summary: "Multi-format ad pack: 6s, 15s, 30s vertical and horizontal cuts from a single hero film.",
    },
  ],

  // YOUTUBE / TEACHING
  youtube: {
    handle: "@AgenticAli",
    url: "https://www.youtube.com/@AgenticAli",
    blurb: "I teach AI automation in plain English. Workflows you can ship the same day, not vapor-demos.",
    topics: ["n8n agents", "Claude API", "Workflow design", "AI for creators", "Local LLMs"],
    videos: [
      { title: "Build your first n8n agent in 30 minutes", views: "42K", length: "28:14", thumb: "portfolio images/thumbnails/youtube-thumbnail (21).png" },
      { title: "Claude vs GPT for production automations", views: "31K", length: "16:08", thumb: "portfolio images/thumbnails/image (13).png" },
      { title: "I replaced a $300/mo SaaS with 80 lines of Python", views: "58K", length: "21:42", thumb: "portfolio images/thumbnails/image (30) (1).jpg" },
      { title: "The n8n pattern that runs my whole agency", views: "23K", length: "19:35", thumb: "portfolio images/thumbnails/Youtube Thumbnails (11).jpg" },
    ],
  },

  // EXPERIENCE — short timeline
  experience: [
    { years: "2024 — Now", role: "AI Automation Engineer", org: "Independent", note: "International clients · custom AI, chatbots, websites in a day." },
    { years: "2025 — Now", role: "Project & Marketing Manager", org: "Brand Kraft (UK)", note: "Cross-functional team lead · AI-driven campaigns + ops." },
    { years: "2024 — 2025", role: "Motion & AI Media", org: "Max Holdings", note: "Editing, motion, AI-generated marketing assets." },
    { years: "2023 — 2024", role: "Animator & Content", org: "Koncept Solutions Intl.", note: "2D animation, paid social campaigns, brand assets." },
  ],

  // TOOLS — grouped
  tools: [
    { group: "AI & Automation", items: ["Claude AI", "n8n", "Zapier", "OpenAI API", "WhisperX", "LangChain", "Cursor"] },
    { group: "Web & Dev", items: ["Next.js", "Supabase", "Vercel", "WordPress", "Shopify", "TypeScript", "Python"] },
    { group: "Design & Motion", items: ["Premiere Pro", "After Effects", "Photoshop", "Illustrator", "Figma", "MidJourney", "Adobe Firefly"] },
    { group: "Growth", items: ["Meta Ads", "Klaviyo", "Brevo", "HubSpot", "Notion", "Slack"] },
  ],
};
