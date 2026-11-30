import {
  Globe2,
  Layers3,
  Workflow,
} from "lucide-react";

export const categories = [
  {
    id: "web",
    number: "01",
    label: "WEBSITE DEVELOPMENT",
    title: "A stronger digital presence.",
    description:
      "Thoughtful, responsive websites that communicate your value, build trust and help turn visitors into customers.",
    icon: Globe2,

    services: [
      {
        title: "Landing Pages",
        price: 1500,
        description:
          "Focused pages for campaigns, products and lead generation, designed around a clear call to action.",
      },
      {
        title: "Corporate Websites",
        price: 3500,
        description:
          "Professional multi-page websites that explain what your business does and build credibility.",
      },
      {
        title: "Custom Web Experiences",
        price: null,
        description:
          "Responsive, interactive web experiences tailored to your brand, audience and goals.",
      },
    ],

    tech: [
      {
        name: "React",
        logo: "https://cdn.simpleicons.org/react/61DAFB",
      },
      {
        name: "JavaScript",
        logo: "https://cdn.simpleicons.org/javascript/F7DF1E",
      },
      {
        name: "HTML5",
        logo: "https://cdn.simpleicons.org/html5/E34F26",
      },
      {
        name: "CSS3",
        logo: "https://cdn.simpleicons.org/css3/1572B6",
      },
      {
        name: "Vite",
        logo: "https://cdn.simpleicons.org/vite/646CFF",
      },
    ],
  },

  {
    id: "ai",
    number: "02",
    label: "AI & BUSINESS AUTOMATION",
    title: "Less repetitive work. More momentum.",
    description:
      "Connect your tools and use AI-powered workflows to handle enquiries, organise leads and streamline everyday operations.",
    icon: Workflow,

    services: [
      {
        title: "AI Lead Capture",
        price: 2500,
        description:
          "Capture enquiries, collect key details, qualify prospects and send organised leads to your team.",
      },
      {
        title: "AI Customer Support",
        price: 3000,
        description:
          "Help customers get quick answers with AI assistants connected to your business information.",
      },
      {
        title: "Workflow Automation",
        price: 1800,
        description:
          "Automate repetitive handoffs, notifications and follow-ups across the tools your team already uses.",
      },
    ],

    tech: [
      {
        name: "OpenAI",
        logo: "https://cdn.simpleicons.org/openai/FFFFFF",
      },
      {
        name: "n8n",
        logo: "https://cdn.simpleicons.org/n8n/EA4B71",
      },
      {
        name: "Node.js",
        logo: "https://cdn.simpleicons.org/nodedotjs/5FA04E",
      },
      {
        name: "WhatsApp",
        logo: "https://cdn.simpleicons.org/whatsapp/25D366",
      },
      {
        name: "Google Sheets",
        logo: "https://cdn.simpleicons.org/googlesheets/34A853",
      },
    ],
  },

  {
    id: "software",
    number: "03",
    label: "CUSTOM SOFTWARE SOLUTIONS",
    title: "Software shaped around your workflow.",
    description:
      "Purpose-built applications and integrations for business processes that off-the-shelf tools cannot quite handle.",
    icon: Layers3,

    services: [
      {
        title: "Business Applications",
        price: null,
        description:
          "Purpose-built tools that help teams manage information and day-to-day operations.",
      },
      {
        title: "API & System Integrations",
        price: null,
        description:
          "Connect platforms and services so information moves reliably between business tools.",
      },
      {
        title: "Custom Management Systems",
        price: null,
        description:
          "Centralise specific workflows with tailored dashboards, data views and management features.",
      },
    ],

    tech: [
      {
        name: "React",
        logo: "https://cdn.simpleicons.org/react/61DAFB",
      },
      {
        name: "Node.js",
        logo: "https://cdn.simpleicons.org/nodedotjs/5FA04E",
      },
      {
        name: "PostgreSQL",
        logo: "https://cdn.simpleicons.org/postgresql/4169E1",
      },
      {
        name: "Supabase",
        logo: "https://cdn.simpleicons.org/supabase/3FCF8E",
      },
      {
        name: "AWS",
        logo: "https://cdn.simpleicons.org/amazonaws/FF9900",
      },
    ],
  },
];
