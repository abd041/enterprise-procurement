import { ReactNode } from "react";

export interface CardGridProps {
  children: ReactNode;
  /** Number of columns at lg breakpoint (2, 3, or 4) */
  columns?: 2 | 3 | 4;
  className?: string;
  /** Gap between cards */
  gap?: "sm" | "md" | "lg";
}

const gapClasses = {
  sm: "gap-4 sm:gap-6",
  md: "gap-6 sm:gap-8",
  lg: "gap-8 sm:gap-10",
};

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

export function CardGrid({
  children,
  columns = 3,
  className = "",
  gap = "md",
}: CardGridProps) {
  return (
    <div
      className={`grid ${columnClasses[columns]} ${gapClasses[gap]} ${className}`.trim()}
      role="list"
    >
      {children}
    </div>
  );
}
