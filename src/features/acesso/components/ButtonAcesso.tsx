import type { ComponentPropsWithRef } from "react";
import styles from "./ButtonAcesso.module.css";

export interface ButtonAcessoProps extends ComponentPropsWithRef<"button"> {
  variant?: "primary" | "outline";
}

export function ButtonAcesso({
  variant = "primary",
  type = "button",
  className,
  ...props
}: ButtonAcessoProps) {
  return (
    <button
      {...props}
      type={type}
      className={[styles.button, styles[variant], className].filter(Boolean).join(" ")}
    />
  );
}
