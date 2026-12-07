import { cn } from "@/shadcn/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

/** A styled link. */
export function A({ className, ...props }: ComponentPropsWithoutRef<"a">) {
  return (
    <a className={cn("text-primary hover:underline", className)} {...props} />
  );
}
