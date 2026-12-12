import type { HTMLAttributes } from "react";
import { cn } from "@/components/ui/cn";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  width?: "content" | "wide";
};

export function Container({ width = "wide", className, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-10",
        width === "wide" ? "max-w-wide" : "max-w-content",
        className,
      )}
      {...props}
    />
  );
}
