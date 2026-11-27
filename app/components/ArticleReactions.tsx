// Article reactions disabled - Supabase removed
"use client";

type ReactionType = "like" | "heart" | "celebrate" | "insightful";

interface ArticleReactionsProps {
  slug: string;
  initialReactions: Record<string, number>;
  initialUserReactions: string[];
}

export function ArticleReactions({
  slug,
  initialReactions,
  initialUserReactions,
}: ArticleReactionsProps) {
  // Feature disabled
  return null;
}
