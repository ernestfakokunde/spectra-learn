import { Track } from "@/types/track"

export const tracks: Track[] = [
  {
    id: "frontend-track",
    title: "Frontend Development",
    level: "Beginner",
    description:
      "Master HTML, CSS, JavaScript, and Git through a structured, beginner-friendly roadmap.",
    slug: "frontend-development",
    totalLevels: 4,
    features: ["Curated resources", "Progress tracking"],
    icon: "</>",
  },
  {
    id: "backend-track",
    title: "Backend Development",
    level: "Intermediate",
    description:
      "Learn server-side programming, databases, APIs, and backend frameworks from scratch.",
    slug: "backend-development",
    totalLevels: 5,
    features: ["Database management", "API development", "Authentication"],
    icon: "⚙️",
  },
  {
    id: "fullstack-track",
    title: "Full Stack Development",
    level: "Advanced",
    description:
      "Become a complete developer by mastering both frontend and backend technologies.",
    slug: "fullstack-development",
    totalLevels: 6,
    features: ["End-to-end projects", "Deployment", "DevOps basics"],
    icon: "🚀",
  }
]
