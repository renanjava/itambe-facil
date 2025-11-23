import { Skeleton } from "./ui/skeleton";
import { Card } from "./ui/card";

interface SkeletonListProps {
  count?: number;
  type?: "card" | "list" | "grid";
}

export function SkeletonList({ count = 6, type = "grid" }: SkeletonListProps) {
  const gridClass = type === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4";

  return (
    <div className={gridClass}>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="p-4 space-y-3 animate-pulse">
          <Skeleton className="h-48 w-full rounded-lg shimmer" />
          <Skeleton className="h-6 w-3/4 shimmer" />
          <Skeleton className="h-4 w-full shimmer" />
          <div className="flex gap-2">
            <Skeleton className="h-4 w-20 shimmer" />
            <Skeleton className="h-4 w-16 shimmer" />
          </div>
        </Card>
      ))}
    </div>
  );
}
