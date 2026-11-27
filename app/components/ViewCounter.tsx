import clsx from "clsx";

export async function ViewCounter({
  slug,
  increment = true,
  className = "text-xs text-slate-200",
}: {
  slug: string;
  increment?: boolean;
  className?: string;
}) {
  // Supabase disabled - returning 0 views
  const viewCount: number = 0;

  return (
    <span className={clsx(className)}>
      {viewCount} reads
    </span>
  );
}
