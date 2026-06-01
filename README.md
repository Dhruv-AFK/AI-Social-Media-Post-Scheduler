# ✨ AETHER_POST — Hyper-Futuristic AI Social Media Scheduler

A premium, full-stack web application built with **Next.js 15 (App Router)**, **Tailwind CSS**, and the official **Google Gen AI SDK**. AETHER_POST leverages artificial intelligence to rapidly brainstorm social media concepts and inject them into an automated scheduling pipeline using the **Late API**. 

The interface features an immersive, sci-fi minimalist glassmorphic dashboard built inside an obsidian-dark space.

---

## 🌌 Key Features

- **💡 Gemini Autonomous Core:** Uses Google's `gemini-2.5-flash` model via the official SDK to refine raw thoughts into highly engaging, 280-character post iterations optimized for X (Twitter).
- **📅 Chronos Schedule Queue:** Hooks directly into the Late API (`getlate.dev`) to manage publishing timelines, supporting both instant delivery and strict date-time targeting.
- **🛸 Sci-Fi Glassmorphism UI:** Designed with an obsidian backdrop (`bg-slate-950`), custom radial glows, and high-fidelity blurred interactive panel docks.
- **🔒 Encapsulated Security Architecture:** Next.js Serverless API routes act as an encrypted barrier, ensuring your proprietary API keys (`GEMINI_API_KEY`, `LATE_API_KEY`) are hidden from public inspect tools.
- **📡 Dynamic Micro-States:** Real-time character monitoring, automated client status notifications, and live pipeline sync actions.

---

## 🛠️ System Stack

- **Framework:** Next.js 15 (App Router Core)
- **Language:** TypeScript 5+
- **Styling:** Tailwind CSS (Glassmorphism architecture)
- **Vector Icons:** Lucide React
- **AI Backend Engine:** `@google/genai` (Google AI Studio Link)
- **Time/Scheduler Utility:** Day.js (UTC & timezone extension layers)

---

## 📂 File Architecture Mapping

```text
├── app/
│   ├── api/
│   │   ├── generate/
│   │   │   └── route.ts       # Secure Gemini API compilation route
│   │   └── post/
│   │       └── route.ts       # Secure Late API interaction route
│   ├── components/
│   │   ├── NewPost.tsx        # Interactive AI prompt console & post manual edit grid
│   │   └── PostsQueue.tsx     # Chronos chronological dispatch timeline monitor
│   ├── layout.tsx             # System-wide dark viewport configurations
│   └── page.tsx               # Monolithic dashboard controller & state-switching nexus
├── .env.local                 # Local environment keys (Strictly Git-ignored)
├── package.json               # Manifest scripts and core dependency tracking
└── tailwind.config.ts         # Global visual utility customizations
