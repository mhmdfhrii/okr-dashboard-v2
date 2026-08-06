import type { ReactNode } from "react";
import { STATUS_COLOR } from "@/constants";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function StatusChip({ status, className, children }: { status: string; className?: string; children?: ReactNode }) {
  const c = STATUS_COLOR[status] || STATUS_COLOR["Hold"];
  return (
    <Badge className={cn("shrink-0", className)} style={{ backgroundColor: c.bg, color: c.fg }}>
      {children ?? status}
    </Badge>
  );
}
