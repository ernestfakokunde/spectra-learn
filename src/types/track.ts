
export type TrackLevel = 'Beginner' | "Intermediate" | "Advanced"

export interface Track {
  id: string;
  title: string;
  level: TrackLevel;
  description: string;
  slug: string;
  totalLevels: number;
  features: string[];
  icon?: string;
}