import type { ComponentPropsWithRef, ReactNode } from "react";

export interface DesignButtonProps extends ComponentPropsWithRef<"button"> {
  intent?: "primary" | "secondary" | "quiet";
  children: ReactNode;
}

export function DesignButton({ intent = "primary", className = "", type = "button", children, ...rest }: DesignButtonProps) {
  return <button {...rest} type={type} className={["ds-button", "ds-button--" + intent, className].filter(Boolean).join(" ")}>{children}</button>;
}

