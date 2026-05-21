import {
  Blocks,
  Bot,
  BriefcaseBusiness,
  Clapperboard,
  LayoutTemplate,
  Lightbulb,
  Rocket,
  Sparkles,
  WandSparkles,
  Zap,
} from "lucide-react";

export const categories = [
  { name: "AI Tools", count: 42, icon: Bot },
  { name: "Vercel & Next.js", count: 18, icon: Rocket },
  { name: "Canva Templates", count: 27, icon: LayoutTemplate },
  { name: "Creator Workflow", count: 31, icon: Clapperboard },
  { name: "Productivity Apps", count: 36, icon: Zap },
  { name: "Digital Business", count: 22, icon: BriefcaseBusiness },
];

export const socialLinks = [
  { label: "YouTube", href: "#" },
  { label: "TikTok", href: "#" },
  { label: "Newsletter", href: "#" },
];

export const articles = [
  {
    category: "AI Tools",
    title: "7 AI tools yang bikin riset konten terasa 3x lebih cepat",
    excerpt:
      "Kumpulan tool praktis untuk merangkum artikel, membuat outline, dan menemukan angle segar tanpa workflow yang ribet.",
    author: "Tech and Tips",
    time: "12 menit lalu",
    readTime: "4 menit baca",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    likes: "2.4K",
    comments: 184,
    saves: 822,
    featured: true,
  },
  {
    category: "Vercel Tutorial",
    title: "Deploy Next.js 15 ke Vercel tanpa drama konfigurasi",
    excerpt:
      "Checklist ringan untuk environment variables, image domain, build command, dan preview deployment.",
    author: "Dev Desk",
    time: "38 menit lalu",
    readTime: "6 menit baca",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    likes: "1.8K",
    comments: 96,
    saves: 516,
  },
  {
    category: "Canva Templates",
    title: "Template carousel edukasi yang masih kelihatan premium di 2026",
    excerpt:
      "Pola layout, kombinasi tipografi, dan struktur slide yang cocok untuk kreator niche edukasi, SaaS, dan digital product.",
    author: "Creator Lab",
    time: "1 jam lalu",
    readTime: "5 menit baca",
    image:
      "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=900&q=80",
    likes: "3.1K",
    comments: 211,
    saves: 1280,
  },
  {
    category: "Creator Workflow",
    title: "Workflow konten mingguan: dari ide mentah sampai jadwal publish",
    excerpt:
      "Sistem sederhana untuk kreator solo agar tetap konsisten tanpa menghabiskan seluruh minggu di kalender editorial.",
    author: "Studio Notes",
    time: "2 jam lalu",
    readTime: "7 menit baca",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
    likes: "978",
    comments: 74,
    saves: 430,
  },
  {
    category: "Productivity Apps",
    title: "Aplikasi produktivitas kecil yang diam-diam menghemat banyak waktu",
    excerpt:
      "Mulai dari launcher, clipboard manager, sampai automation ringan untuk kerja harian di laptop.",
    author: "App Radar",
    time: "3 jam lalu",
    readTime: "3 menit baca",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    likes: "1.2K",
    comments: 63,
    saves: 690,
  },
  {
    category: "Digital Business",
    title: "Cara validasi ide digital product sebelum bikin landing page",
    excerpt:
      "Gunakan sinyal komunitas, pencarian keyword, dan pre-order mini untuk membaca demand lebih cepat.",
    author: "Market Signal",
    time: "5 jam lalu",
    readTime: "8 menit baca",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    likes: "2.0K",
    comments: 129,
    saves: 902,
  },
];

export const trendingNews = [
  {
    source: "AI Watch",
    title: "Model video generatif makin murah untuk kreator indie",
    image:
      "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?auto=format&fit=crop&w=240&q=80",
  },
  {
    source: "Startup Brief",
    title: "Tools no-code baru fokus ke automasi bisnis mikro",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=240&q=80",
  },
  {
    source: "Platform Notes",
    title: "Format newsletter premium kembali naik di niche edukasi",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=240&q=80",
  },
];

export const topics = [
  "#aitools",
  "#nextjs",
  "#creatorstack",
  "#canvatips",
  "#productivity",
  "#digitalproduct",
  "#internetculture",
  "#solopreneur",
];

export const recommendedTools = [
  { name: "Notion AI", label: "Workspace pintar", icon: Sparkles },
  { name: "Vercel", label: "Deploy frontend", icon: Rocket },
  { name: "Canva", label: "Template visual", icon: WandSparkles },
  { name: "Tally", label: "Form validasi", icon: Blocks },
  { name: "Raycast", label: "Launcher cepat", icon: Lightbulb },
];

export const sponsored = {
  label: "Sponsor",
  title: "Launch Kit untuk kreator digital",
  description:
    "Bundle landing page, prompt riset, dan template email untuk merilis produk pertama lebih rapi.",
  cta: "Lihat kit",
};
