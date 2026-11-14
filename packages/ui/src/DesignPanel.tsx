import type { ComponentPropsWithRef } from "react";
export function DesignPanel({ className = "", ...props }: ComponentPropsWithRef<"section">) {
  return <section {...props} className={["ds-panel", className].filter(Boolean).join(" ")} />;
}

