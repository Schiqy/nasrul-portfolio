import { Bot, LayoutDashboard, MonitorSmartphone } from "lucide-react";

// Case studies shown in the "Selected work" section.
//
// IMPORTANT: the entries below are EXAMPLES to show the layout.
// They are marked `example: true`, which shows an "Example" badge
// on the card. Replace them with your real projects (and remove
// `example: true`) before going live.
//
// Every piece of visible text is { en, ms }.
//
// Fields:
//   category   – which service it belongs to
//   title      – what was built
//   client     – client type and location (no names needed)
//   challenge  – the problem before the project
//   solution   – what you built and how
//   results    – 2–3 measurable outcomes ({ value, label })
//   tech       – tools used
//   image      – optional screenshot path, e.g. "/work/clinic.png"
//                (put the file in /public/work/)
//   link       – optional live URL
//   icon       – shown when there is no image

export const projects = [
  {
    id: "lead-automation",
    example: true,
    category: { en: "AI & automation", ms: "AI & automasi" },
    title: {
      en: "WhatsApp lead capture for a property agency",
      ms: "Pengumpulan prospek WhatsApp untuk agensi hartanah",
    },
    client: {
      en: "Property agency, Selangor",
      ms: "Agensi hartanah, Selangor",
    },
    challenge: {
      en: "Enquiries from ads and WhatsApp were answered hours late and tracked in personal chats, so hot leads went cold.",
      ms: "Pertanyaan daripada iklan dan WhatsApp dibalas lewat berjam-jam dan dijejak dalam chat peribadi, jadi prospek panas menjadi sejuk.",
    },
    solution: {
      en: "An AI assistant replies instantly, asks qualifying questions and sends organised leads to a shared sheet and the right agent.",
      ms: "Pembantu AI membalas serta-merta, bertanya soalan penilaian dan menghantar prospek yang tersusun ke helaian kongsi dan ejen yang betul.",
    },
    results: [
      {
        value: "< 1 min",
        label: { en: "first response time", ms: "masa respons pertama" },
      },
      {
        value: "100%",
        label: { en: "of leads logged", ms: "prospek direkodkan" },
      },
      {
        value: "20+ hrs",
        label: { en: "saved each month", ms: "dijimatkan setiap bulan" },
      },
    ],
    tech: ["n8n", "OpenAI", "WhatsApp", "Google Sheets"],
    icon: Bot,
  },
  {
    id: "clinic-website",
    example: true,
    category: { en: "Websites", ms: "Laman web" },
    title: {
      en: "Corporate website for a dental clinic",
      ms: "Laman web korporat untuk klinik pergigian",
    },
    client: {
      en: "Dental clinic, Kuala Lumpur",
      ms: "Klinik pergigian, Kuala Lumpur",
    },
    challenge: {
      en: "An outdated site that was hard to use on mobile and gave patients no easy way to book.",
      ms: "Laman web lama yang sukar digunakan di telefon dan tiada cara mudah untuk pesakit membuat temujanji.",
    },
    solution: {
      en: "A fast, mobile-first website with clear service pages, patient FAQs and one-tap WhatsApp booking.",
      ms: "Laman web pantas yang mengutamakan telefon, dengan halaman perkhidmatan yang jelas, soalan lazim dan tempahan WhatsApp sekali tekan.",
    },
    results: [
      {
        value: "2×",
        label: {
          en: "more booking enquiries",
          ms: "lebih banyak pertanyaan tempahan",
        },
      },
      {
        value: "1.2s",
        label: { en: "average load time", ms: "purata masa muat" },
      },
    ],
    tech: ["React", "Vite", "CSS", "Vercel"],
    icon: MonitorSmartphone,
  },
  {
    id: "inventory-system",
    example: true,
    category: { en: "Custom software", ms: "Perisian tersuai" },
    title: {
      en: "Inventory and order dashboard for a distributor",
      ms: "Papan pemuka inventori dan pesanan untuk pengedar",
    },
    client: {
      en: "F&B distributor, Penang",
      ms: "Pengedar F&B, Pulau Pinang",
    },
    challenge: {
      en: "Stock and orders lived in several spreadsheets, causing double entries and frequent stock-outs.",
      ms: "Stok dan pesanan disimpan dalam beberapa spreadsheet, menyebabkan kemasukan berganda dan stok kerap habis.",
    },
    solution: {
      en: "One web dashboard for stock, orders and low-stock alerts, with role-based access for the team.",
      ms: "Satu papan pemuka web untuk stok, pesanan dan amaran stok rendah, dengan akses mengikut peranan untuk pasukan.",
    },
    results: [
      {
        value: "70%",
        label: {
          en: "less manual data entry",
          ms: "kurang kemasukan data manual",
        },
      },
      {
        value: "Real-time",
        label: { en: "stock visibility", ms: "paparan stok" },
      },
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Supabase"],
    icon: LayoutDashboard,
  },
];
