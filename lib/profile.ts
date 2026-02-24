import { promises as fs } from "node:fs";
import path from "node:path";

export type ProfileResponse = {
  user: string;
  assessments: {
    disc: {
      primary: string;
      scores: Record<string, number>;
      communication_style: string;
      prefers: string[];
      avoids: string[];
    };
    big_five: {
      openness: number;
      conscientiousness: number;
      extraversion: number;
      agreeableness: number;
      neuroticism: number;
    };
    motivators: {
      primary: string;
      secondary: string;
      scores: Record<string, number>;
    };
  };
  ai_brief: string;
  last_updated: string;
};

export async function getProfile(userId: string): Promise<ProfileResponse | null> {
  const profilePath = path.join(process.cwd(), "data", "profiles", `${userId}.json`);

  try {
    const raw = await fs.readFile(profilePath, "utf-8");
    return JSON.parse(raw) as ProfileResponse;
  } catch {
    return null;
  }
}
