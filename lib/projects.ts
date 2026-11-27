export type ProjectStatus = "live" | "wip" | "academic"

export interface Project {
  id: string
  title: string
  /** One line above the title. What this is. */
  kicker: string
  description: string
  /** What was genuinely hard. This is what separates a project from a tutorial. */
  challenge: string
  tags: string[]
  year: string
  status: ProjectStatus
  href?: string
  githubUrl: string
  image: string
  /** Per-project accent — stops six screens from looking like the same screen. */
  accent: string
  /** Darkened accent for small text. The bright ones sit near 2.5:1 on cream,
   *  which fails WCAG AA; these clear 5:1. */
  accentInk: string
}

/**
 * Stacks verified from each repo's package.json, not from what the site
 * used to claim. DSTools was listed as Next.js + Prisma; it is actually
 * Vite + React on Neon.
 */
export const projects: Project[] = [
  {
    id: "01",
    title: "LeiriAgenda",
    kicker: "Events platform",
    description:
      "Where Leiria finds out what's happening. A cultural agenda with community-submitted events, ticketing and payments.",
    challenge:
      "Real payments with Stripe — webhooks, order state, and what happens when a payment fails halfway through.",
    tags: ["Next.js", "TypeScript", "Stripe", "Tailwind"],
    year: "2025—26",
    status: "live",
    href: "https://leiriagenda-rouge.vercel.app",
    githubUrl: "https://github.com/vitorianfonseca/vf-leiriagenda",
    image: "/projects/leiriagenda.png",
    accent: "#FB7185",
    accentInk: "#C2415A",
  },
  {
    id: "02",
    title: "Unidesk",
    kicker: "Productivity for students",
    description:
      "Task management, note-taking and study planning in one interface. Built for the chaos of a university semester.",
    challenge:
      "A custom scraper and parser to import real course plans from institutions — real-world data never arrives clean.",
    tags: ["React", "TypeScript", "Supabase", "TanStack Query"],
    year: "2024",
    status: "live",
    href: "https://vf-unidesk.vercel.app/",
    githubUrl: "https://github.com/vitorianfonseca/vf-unidesk",
    image: "/projects/unidesk.png",
    accent: "#A3B31F",
    accentInk: "#6B7714",
  },
  {
    id: "03",
    title: "DSTools",
    kicker: "Guide & base-builder",
    description:
      "A complete guide and base planner for Don't Starve Together. For surviving one of gaming's most brutal worlds.",
    challenge:
      "Modelling the dependencies between recipes, resources and seasons — then serving that fast out of Postgres.",
    tags: ["React", "TypeScript", "Neon Postgres", "TanStack Query"],
    year: "2024",
    status: "live",
    href: "https://dst-tools.vercel.app/",
    githubUrl: "https://github.com/vitorianfonseca/dstools",
    image: "/projects/dstools.png",
    accent: "#E8873C",
    accentInk: "#A5551A",
  },
  {
    id: "04",
    title: "WeatherSense IoT",
    kicker: "Real-time telemetry",
    description:
      "A cloud-connected weather station. Sensors on an ESP32 push readings over Wi-Fi to ThingSpeak, and the dashboard renders them live.",
    challenge:
      "Leaving the browser. Firmware, a transport protocol, a third-party cloud and a dashboard — four systems that have to agree.",
    tags: ["ESP32", "ThingSpeak", "PHP", "JavaScript"],
    year: "2025",
    status: "live",
    href: "https://iot-weather-dashboard.vercel.app",
    githubUrl: "https://github.com/vitorianfonseca/uni-iot-weather-dashboard",
    image: "/projects/iot.png",
    accent: "#5EC8D8",
    accentInk: "#2C7683",
  },
  {
    id: "05",
    title: "MyPokédex GO",
    kicker: "Built for fun",
    description:
      "A Pokédex with your own account, for people who play Pokémon GO. Google sign-in and a collection that follows you around.",
    challenge:
      "Real authentication with Firebase, and keeping a collection in sync across devices without ghost state.",
    tags: ["Next.js", "TypeScript", "Firebase", "PokéAPI"],
    year: "2025",
    status: "live",
    href: "https://mypokedexgo.vercel.app",
    githubUrl: "https://github.com/vitorianfonseca/vf-mypokedexgo",
    image: "/projects/pokedex.png",
    accent: "#F5A524",
    accentInk: "#9A6206",
  },
  {
    id: "06",
    title: "La Redoute — Audio & Hi-Fi",
    kicker: "Academic · SGI",
    description:
      "An e-commerce clone of the audio and hi-fi department, with catalogue, cart and checkout. Information Systems Management coursework.",
    challenge:
      "Reproducing the information architecture of a real store — categories, filters and search that hold up against a large catalogue.",
    tags: ["React", "TypeScript", "TanStack Query", "Vite"],
    year: "2025—26",
    status: "academic",
    href: "https://project-sgi.vercel.app",
    githubUrl: "https://github.com/vitorianfonseca/uni-sgi-project",
    image: "/projects/sgi.png",
    accent: "#E63156",
    accentInk: "#B01E3D",
  },
]

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  wip: "In Progress",
  academic: "Academic",
}
