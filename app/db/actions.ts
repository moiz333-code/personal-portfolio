"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { v4 as uuidv4 } from "uuid";
import { type CurrentlyPlaying, getCurrentlyPlaying as getSpotifyCurrentlyPlaying } from "./spotify";

type ReactionType = "like" | "heart" | "celebrate" | "insightful";
const VALID_REACTIONS: ReactionType[] = [
  "like",
  "heart",
  "celebrate",
  "insightful",
];

type CreateContactResponse = {
  success: boolean;
  error?: string;
};

// Supabase removed - returning 0
export async function incrementViewCount(slug: string) {
  return 0;
}

// Supabase removed - returning empty object
export async function getArticleReactions(slug: string) {
  const reactionCounts: Record<string, number> = {};
  VALID_REACTIONS.forEach(type => {
    reactionCounts[type] = 0;
  });
  return reactionCounts;
}

// Get user's reactions for an article from cookie
export async function getUserReactions(slug: string) {
  const cookieStore = await cookies();
  const reactionsJson = cookieStore.get(`article_reactions_${slug}`)?.value;
  
  if (!reactionsJson) return [];
  
  try {
    return JSON.parse(reactionsJson) as string[];
  } catch {
    return [];
  }
}

// Supabase removed - stub function
export async function toggleReaction(slug: string, reactionType: ReactionType) {
  return { 
    success: false, 
    message: 'Feature disabled' 
  };
}

export async function createContact(email: string): Promise<CreateContactResponse> {
  try {
    const response = await fetch(
      "https://app.loops.so/api/v1/contacts/create",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.LOOPS_API_KEY}`,
        },
        body: JSON.stringify({ email, userGroup: "Blogfolio" }),
      },
    );

    if (!response.ok) {
      throw new Error("Failed to create contact");
    }

    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to create contact" };
  }
}

export async function getCurrentlyPlaying(): Promise<CurrentlyPlaying | null> {
  try {
    const result = await getSpotifyCurrentlyPlaying();
    return result || null;
  } catch (error) {
    console.error("Error fetching Spotify data:", error);
    return null;
  }
}
