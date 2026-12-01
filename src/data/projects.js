import { Bot, LayoutDashboard, MonitorSmartphone } from "lucide-react";

// Case studies shown in the "Selected Work" section.
//
// IMPORTANT: the entries below are EXAMPLES to show the layout.
// They are marked `example: true`, which shows an "Example" badge
// on the card. Replace them with your real projects (and remove
// `example: true`) before going live.
//
// Fields:
//   category   – short label, e.g. "Website Development"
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
    category: "AI & Business Automation",
    title: "WhatsApp lead capture for a property agency",
    client: "Property agency · Selangor",
    challenge:
      "Enquiries from ads and WhatsApp were answered hours late and tracked in personal chats, so hot leads went cold.",
    solution:
      "An AI assistant replies instantly, asks qualifying questions and sends organised leads to a shared sheet and the right agent.",
    results: [
      { value: "< 1 min", label: "first response time" },
      { value: "100%", label: "of leads logged" },
      { value: "20+ hrs", label: "saved each month" },
    ],
    tech: ["n8n", "OpenAI", "WhatsApp", "Google Sheets"],
    icon: Bot,
  },
  {
    id: "clinic-website",
    example: true,
    category: "Website Development",
    title: "Corporate website for a dental clinic",
    client: "Dental clinic · Kuala Lumpur",
    challenge:
      "An outdated site that was hard to use on mobile and gave patients no easy way to book.",
    solution:
      "A fast, mobile-first website with clear service pages, patient FAQs and one-tap WhatsApp booking.",
    results: [
      { value: "2×", label: "more booking enquiries" },
      { value: "1.2s", label: "average load time" },
    ],
    tech: ["React", "Vite", "CSS", "Vercel"],
    icon: MonitorSmartphone,
  },
  {
    id: "inventory-system",
    example: true,
    category: "Custom Software Solutions",
    title: "Inventory and order dashboard for a distributor",
    client: "F&B distributor · Penang",
    challenge:
      "Stock and orders lived in several spreadsheets, causing double entries and frequent stock-outs.",
    solution:
      "A central web dashboard for stock, orders and low-stock alerts, with role-based access for the team.",
    results: [
      { value: "70%", label: "less manual data entry" },
      { value: "Real-time", label: "stock visibility" },
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Supabase"],
    icon: LayoutDashboard,
  },
];
