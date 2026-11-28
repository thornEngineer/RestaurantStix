import type { ReactNode } from "react";

export interface StatsCardProps {
  title: string;
  value: number | string;
  icon: ReactNode;
  onClick: () => void;
}
