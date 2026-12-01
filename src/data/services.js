import {
  Globe2,
  GraduationCap,
  Layers3,
  Workflow,
} from "lucide-react";

// Every piece of visible text is { en, ms }.
// `title.en` is also used as the service's ID in the contact form,
// so keep English titles unique.

const logo = (slug, color) =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

export const categories = [
  {
    id: "web",
    tab: { en: "Websites", ms: "Laman web" },
    title: {
      en: "A stronger digital presence.",
      ms: "Kehadiran digital yang lebih kukuh.",
    },
    description: {
      en: "Responsive websites that explain what you do, build trust and turn visitors into customers.",
      ms: "Laman web responsif yang menerangkan perniagaan anda, membina kepercayaan dan menukar pelawat menjadi pelanggan.",
    },
    icon: Globe2,

    services: [
      {
        title: { en: "Landing Pages", ms: "Landing Page" },
        price: 1500,
        description: {
          en: "Focused pages for campaigns, products and lead generation, built around one clear call to action.",
          ms: "Halaman khusus untuk kempen, produk dan pengumpulan prospek, dibina di sekitar satu tindakan yang jelas.",
        },
      },
      {
        title: { en: "Corporate Websites", ms: "Laman Web Korporat" },
        price: 3500,
        description: {
          en: "Professional multi-page websites that explain what your business does and build credibility.",
          ms: "Laman web profesional berbilang halaman yang menerangkan perniagaan anda dan membina kredibiliti.",
        },
      },
      {
        title: {
          en: "Custom Web Experiences",
          ms: "Pengalaman Web Tersuai",
        },
        price: null,
        description: {
          en: "Interactive web experiences tailored to your brand, audience and goals.",
          ms: "Pengalaman web interaktif yang disesuaikan dengan jenama, audiens dan matlamat anda.",
        },
      },
    ],

    tech: [
      { name: "React", logo: logo("react", "61DAFB") },
      { name: "JavaScript", logo: logo("javascript", "F7DF1E") },
      { name: "HTML5", logo: logo("html5", "E34F26") },
      { name: "CSS", logo: logo("css", "1572B6") },
      { name: "Vite", logo: logo("vite", "646CFF") },
    ],
  },

  {
    id: "ai",
    tab: { en: "AI & automation", ms: "AI & automasi" },
    title: {
      en: "Less repetitive work. More momentum.",
      ms: "Kurang kerja berulang. Lebih banyak kemajuan.",
    },
    description: {
      en: "Connect your tools and let AI-powered workflows handle enquiries, organise leads and take care of routine operations.",
      ms: "Hubungkan alatan anda dan biarkan aliran kerja berkuasa AI mengendalikan pertanyaan, menyusun prospek dan menguruskan operasi rutin.",
    },
    icon: Workflow,

    services: [
      {
        title: { en: "AI Lead Capture", ms: "Pengumpulan Prospek AI" },
        price: 2500,
        description: {
          en: "Capture enquiries, collect key details, qualify prospects and send organised leads to your team.",
          ms: "Terima pertanyaan, kumpul butiran penting, nilai prospek dan hantar prospek yang tersusun kepada pasukan anda.",
        },
      },
      {
        title: {
          en: "AI Customer Support",
          ms: "Sokongan Pelanggan AI",
        },
        price: 3000,
        description: {
          en: "Give customers quick answers with an AI assistant that knows your business information.",
          ms: "Beri pelanggan jawapan pantas dengan pembantu AI yang mengetahui maklumat perniagaan anda.",
        },
      },
      {
        title: {
          en: "Workflow Automation",
          ms: "Automasi Aliran Kerja",
        },
        price: 1800,
        description: {
          en: "Automate repetitive handoffs, notifications and follow-ups across the tools your team already uses.",
          ms: "Automasikan serahan tugas, notifikasi dan susulan yang berulang merentas alatan yang sudah digunakan oleh pasukan anda.",
        },
      },
    ],

    tech: [
      { name: "OpenAI" },
      { name: "n8n", logo: logo("n8n", "EA4B71") },
      { name: "Node.js", logo: logo("nodedotjs", "5FA04E") },
      { name: "WhatsApp", logo: logo("whatsapp", "25D366") },
      { name: "Google Sheets", logo: logo("googlesheets", "34A853") },
    ],
  },

  {
    id: "software",
    tab: { en: "Custom software", ms: "Perisian tersuai" },
    title: {
      en: "Software shaped around your workflow.",
      ms: "Perisian yang dibentuk mengikut cara anda bekerja.",
    },
    description: {
      en: "Purpose-built applications and integrations for the processes off-the-shelf tools can't quite handle.",
      ms: "Aplikasi dan integrasi khusus untuk proses yang tidak dapat ditangani sepenuhnya oleh perisian sedia ada.",
    },
    icon: Layers3,

    services: [
      {
        title: {
          en: "Business Applications",
          ms: "Aplikasi Perniagaan",
        },
        price: null,
        description: {
          en: "Purpose-built tools that help teams manage information and day-to-day operations.",
          ms: "Alatan khusus yang membantu pasukan mengurus maklumat dan operasi harian.",
        },
      },
      {
        title: {
          en: "API & System Integrations",
          ms: "Integrasi API & Sistem",
        },
        price: null,
        description: {
          en: "Connect platforms and services so information moves reliably between your business tools.",
          ms: "Sambungkan platform dan perkhidmatan supaya maklumat bergerak dengan lancar antara alatan perniagaan anda.",
        },
      },
      {
        title: {
          en: "Custom Management Systems",
          ms: "Sistem Pengurusan Tersuai",
        },
        price: null,
        description: {
          en: "Bring a specific workflow into one place with tailored dashboards, data views and management features.",
          ms: "Satukan aliran kerja tertentu di satu tempat dengan papan pemuka, paparan data dan ciri pengurusan yang disesuaikan.",
        },
      },
    ],

    tech: [
      { name: "React", logo: logo("react", "61DAFB") },
      { name: "Node.js", logo: logo("nodedotjs", "5FA04E") },
      { name: "PostgreSQL", logo: logo("postgresql", "4169E1") },
      { name: "Supabase", logo: logo("supabase", "3FCF8E") },
      { name: "AWS" },
    ],
  },

  {
    id: "coaching",
    tab: { en: "AI coaching", ms: "Bimbingan AI" },
    title: {
      en: "Learn to build with AI, one-to-one.",
      ms: "Belajar membina dengan AI, secara 1:1.",
    },
    description: {
      en: "Hands-on personal coaching where you build real AI agents, automations and websites alongside me, at your own pace.",
      ms: "Bimbingan peribadi secara praktikal: anda membina ejen AI, automasi dan laman web sebenar bersama saya, mengikut rentak anda.",
    },
    icon: GraduationCap,
    techTitle: {
      en: "Tools you will learn",
      ms: "Alatan yang akan anda pelajari",
    },

    services: [
      {
        title: {
          en: "AI Agent & Automation Coaching",
          ms: "Bimbingan Ejen AI & Automasi",
        },
        price: 399,
        priceLabel: {
          en: "One 3-hour session",
          ms: "Satu sesi 3 jam",
        },
        cta: { en: "Book a session", ms: "Tempah sesi" },
        description: {
          en: "Design and build an AI agent or automation for your own work, using Claude, Codex, Hermes Agent, n8n and Composio.",
          ms: "Reka dan bina ejen AI atau automasi untuk kerja anda sendiri menggunakan Claude, Codex, Hermes Agent, n8n dan Composio.",
        },
        includes: [
          {
            en: "Pre-session call to set your goal",
            ms: "Panggilan pra-sesi untuk menetapkan matlamat",
          },
          {
            en: "3 hours of live, hands-on building",
            ms: "3 jam membina secara langsung",
          },
          {
            en: "A working agent or workflow you keep",
            ms: "Ejen atau aliran kerja yang berfungsi, milik anda",
          },
          {
            en: "Recording and step-by-step notes",
            ms: "Rakaman dan nota langkah demi langkah",
          },
          {
            en: "7 days of WhatsApp follow-up support",
            ms: "Sokongan susulan WhatsApp selama 7 hari",
          },
        ],
      },
      {
        title: {
          en: "AI Website Building Coaching",
          ms: "Bimbingan Membina Laman Web dengan AI",
        },
        price: 699,
        priceLabel: {
          en: "Two 3-hour sessions",
          ms: "Dua sesi 3 jam",
        },
        cta: { en: "Book a session", ms: "Tempah sesi" },
        description: {
          en: "Go from idea to a live website. Learn to plan, build and launch your own site with AI coding tools like Claude Code and Codex.",
          ms: "Daripada idea kepada laman web yang dilancarkan. Belajar merancang, membina dan melancarkan laman web anda sendiri dengan alatan pengekodan AI seperti Claude Code dan Codex.",
        },
        includes: [
          {
            en: "Session 1: plan, design and build",
            ms: "Sesi 1: rancang, reka dan bina",
          },
          {
            en: "Session 2: refine, connect a domain, go live",
            ms: "Sesi 2: perhalusi, sambung domain, lancarkan",
          },
          {
            en: "Your own website, deployed and owned by you",
            ms: "Laman web anda sendiri, dilancarkan dan milik anda",
          },
          {
            en: "Recordings, notes and reusable prompts",
            ms: "Rakaman, nota dan prompt yang boleh diguna semula",
          },
          {
            en: "14 days of WhatsApp follow-up support",
            ms: "Sokongan susulan WhatsApp selama 14 hari",
          },
        ],
      },
      {
        title: {
          en: "Team AI Workshops",
          ms: "Bengkel AI untuk Pasukan",
        },
        price: null,
        cta: { en: "Request a quote", ms: "Minta sebut harga" },
        description: {
          en: "Group sessions that help your team use AI agents and automation in their day-to-day work, online or on-site.",
          ms: "Sesi berkumpulan yang membantu pasukan anda menggunakan ejen AI dan automasi dalam kerja harian, secara dalam talian atau di lokasi anda.",
        },
        includes: [
          {
            en: "Built around your team's tools",
            ms: "Dibina di sekitar alatan pasukan anda",
          },
          {
            en: "Hands-on exercises with real use cases",
            ms: "Latihan praktikal dengan kes penggunaan sebenar",
          },
          {
            en: "Follow-up resources for every attendee",
            ms: "Bahan susulan untuk setiap peserta",
          },
        ],
      },
    ],

    tech: [
      { name: "Claude", logo: logo("claude", "D97757") },
      { name: "Codex" },
      { name: "Hermes Agent" },
      { name: "n8n", logo: logo("n8n", "EA4B71") },
      { name: "Composio" },
    ],
  },
];
