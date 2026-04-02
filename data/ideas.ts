export type Category =
  | "instant"
  | "automate"
  | "fix"
  | "learn"
  | "life"
  | "ai";

export interface Idea {
  id: number;
  title: string;
  description: string;
  category: Category;
  icon: string;
}

export const categories: { key: Category | "all"; label: string; icon: string }[] = [
  { key: "all", label: "All", icon: "◉" },
  { key: "instant", label: "Instant Apps", icon: "⚡" },
  { key: "automate", label: "Automate", icon: "⚙️" },
  { key: "fix", label: "Fix & Ship", icon: "🚀" },
  { key: "learn", label: "Learn", icon: "📖" },
  { key: "life", label: "Life Hacks", icon: "💡" },
  { key: "ai", label: "AI Power", icon: "✦" },
];

export const ideas: Idea[] = [
  // Instant Apps
  { id: 1, title: "Landing page while waiting for coffee", description: "Scaffold, style and deploy a project landing page in one espresso break.", category: "instant", icon: "⚡" },
  { id: 2, title: "Portfolio site from the park bench", description: "Tell Claude your stack and projects — get a deployed portfolio in minutes.", category: "instant", icon: "⚡" },
  { id: 3, title: "Event countdown page for friends", description: "Birthday, wedding, trip — spin up a shareable countdown with one prompt.", category: "instant", icon: "⚡" },
  { id: 4, title: "Blog starter on the train", description: "Next.js + MDX blog with your first post, live before your stop.", category: "instant", icon: "⚡" },
  { id: 5, title: "Restaurant menu site for a friend", description: "Photos, prices, hours — a real site, not a Facebook page.", category: "instant", icon: "⚡" },
  { id: 6, title: "Link-in-bio page in 2 minutes", description: "Better than Linktree. Your domain, your design, your deploy.", category: "instant", icon: "⚡" },
  { id: 7, title: "Wedding RSVP app from bed", description: "Guest list, meal choices, plus-ones — all handled before breakfast.", category: "instant", icon: "⚡" },
  { id: 8, title: "Startup idea validator page", description: "Quick landing + waitlist form to test if anyone actually wants it.", category: "instant", icon: "⚡" },

  // Automate
  { id: 9, title: "Price checker that runs daily", description: "Cron job monitors competitor prices and sends you a summary.", category: "automate", icon: "⚙️" },
  { id: 10, title: "Auto-post blog to social media", description: "New MDX file triggers a tweet, LinkedIn post, and Bluesky update.", category: "automate", icon: "⚙️" },
  { id: 11, title: "Invoice PDF generator", description: "API route that turns JSON into beautiful branded invoices.", category: "automate", icon: "⚙️" },
  { id: 12, title: "GitHub star notifier", description: "Get a Slack ping every time someone stars your repo.", category: "automate", icon: "⚙️" },
  { id: 13, title: "Weekly digest email from RSS feeds", description: "Aggregate your favorite sources into one clean email every Monday.", category: "automate", icon: "⚙️" },
  { id: 14, title: "Uptime monitor for your sites", description: "Cron pings your URLs every 5 minutes, alerts on failure.", category: "automate", icon: "⚙️" },
  { id: 15, title: "Auto-cleanup old Vercel previews", description: "Script that removes preview deployments older than 30 days.", category: "automate", icon: "⚙️" },
  { id: 16, title: "Expense tracker webhook", description: "Bank notification → parse → log to your personal finance dashboard.", category: "automate", icon: "⚙️" },

  // Fix & Ship
  { id: 17, title: "Fix a prod bug from the bus", description: "Read error logs, patch the file, push — all from your phone.", category: "fix", icon: "🚀" },
  { id: 18, title: "Add dark mode during lunch break", description: "CSS variables, toggle component, deploy. Done before dessert.", category: "fix", icon: "🚀" },
  { id: 19, title: "Update dependencies in a waiting room", description: "Review changelogs, bump versions, run tests, merge.", category: "fix", icon: "🚀" },
  { id: 20, title: "Hotfix a typo on production", description: "Spotted a misspelling? Fixed and deployed in 30 seconds.", category: "fix", icon: "🚀" },
  { id: 21, title: "Add analytics to any deployed app", description: "Drop in Vercel Analytics with one command while commuting.", category: "fix", icon: "🚀" },
  { id: 22, title: "Review and merge a PR from anywhere", description: "Read the diff, check the build, approve — no laptop needed.", category: "fix", icon: "🚀" },
  { id: 23, title: "Ship a feature flag system", description: "Edge Config + a few lines. Toggle features without redeploying.", category: "fix", icon: "🚀" },
  { id: 24, title: "Roll back a bad deploy instantly", description: "One command to promote the previous working deployment.", category: "fix", icon: "🚀" },

  // Learn
  { id: 25, title: "Generate a personal coding tutorial", description: "Ask Claude to teach you any framework with a hands-on project.", category: "learn", icon: "📖" },
  { id: 26, title: "Build a flashcard app to study APIs", description: "Custom spaced-repetition app for the tech you're learning.", category: "learn", icon: "📖" },
  { id: 27, title: "Explore a new library by building with it", description: "Best way to learn: ask Claude to scaffold a real project using it.", category: "learn", icon: "📖" },
  { id: 28, title: "Daily coding challenge tracker", description: "App that logs your LeetCode/Advent progress with streaks.", category: "learn", icon: "📖" },
  { id: 29, title: "Architecture decision diary", description: "Log every tech decision with context. Future you will thank you.", category: "learn", icon: "📖" },
  { id: 30, title: "Interactive regex playground", description: "Custom tool that visualizes and tests your regex patterns live.", category: "learn", icon: "📖" },
  { id: 31, title: "Git cheatsheet as a deployed app", description: "Your personal reference, always in your pocket, always up to date.", category: "learn", icon: "📖" },

  // Life Hacks
  { id: 32, title: "Meal planner synced with grocery list", description: "Plan the week, generate the shopping list, share with partner.", category: "life", icon: "💡" },
  { id: 33, title: "Habit tracker with streak counter", description: "Simple, beautiful, yours. No subscription, no ads.", category: "life", icon: "💡" },
  { id: 34, title: "Family photo gallery app", description: "Private, fast, deployed on your domain. Better than Google Photos sharing.", category: "life", icon: "💡" },
  { id: 35, title: "Apartment hunting score card", description: "Rate and compare apartments with custom criteria and photos.", category: "life", icon: "💡" },
  { id: 36, title: "Gift idea tracker for everyone you know", description: "Never forget a birthday gift idea. Log them year-round.", category: "life", icon: "💡" },
  { id: 37, title: "Personal wiki for your life", description: "Recipes, contacts, passwords hints, travel notes — all yours.", category: "life", icon: "💡" },
  { id: 38, title: "Reading list with progress tracking", description: "Better than Goodreads. Minimalist. No social features you don't want.", category: "life", icon: "💡" },
  { id: 39, title: "Morning dashboard for your day", description: "Weather, calendar, todos, motivational quote — one glance.", category: "life", icon: "💡" },

  // AI Power
  { id: 40, title: "AI chatbot for your small business", description: "Customer support bot trained on your FAQ. Deployed in 5 minutes.", category: "ai", icon: "✦" },
  { id: 41, title: "Content repurposer pipeline", description: "Paste a blog post, get tweets, LinkedIn posts, and newsletter copy.", category: "ai", icon: "✦" },
  { id: 42, title: "AI meeting notes summarizer", description: "Paste transcript, get action items, decisions, and follow-ups.", category: "ai", icon: "✦" },
  { id: 43, title: "Smart form that understands intent", description: "Users describe what they want in plain text. AI routes it correctly.", category: "ai", icon: "✦" },
  { id: 44, title: "Personalized daily briefing app", description: "AI curates news, weather, and tasks into your morning read.", category: "ai", icon: "✦" },
  { id: 45, title: "AI code reviewer for your team", description: "Automated PR reviews with context-aware suggestions.", category: "ai", icon: "✦" },
  { id: 46, title: "Voice-to-app idea logger", description: "Speak your idea, AI structures it, saves to your idea backlog.", category: "ai", icon: "✦" },
  { id: 47, title: "Multi-language site in one prompt", description: "AI translates your content, generates routes for each locale.", category: "ai", icon: "✦" },
  { id: 48, title: "AI image generator for blog headers", description: "Describe the vibe, get on-brand images for every post.", category: "ai", icon: "✦" },
];
