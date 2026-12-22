import type { ComponentProps, CSSProperties } from "react";
import { cn } from "../utils/cn";

type PaneProps = ComponentProps<"div"> & { tint?: string; deep?: string };

/** The frosted card. Give it a colour, it picks up whatever is behind it. */
export function Pane({ tint, deep, className, style, ...rest }: PaneProps) {
  const colors = {
    ...(tint && { "--tint": tint }),
    ...(deep && { "--deep": deep }),
  } as CSSProperties;
  return <div className={cn("pane", className)} style={{ ...colors, ...style }} {...rest} />;
}
