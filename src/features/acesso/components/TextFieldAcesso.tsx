import type { ReactNode } from "react";
import styles from "./TextFieldAcesso.module.css";

export interface TextFieldAcessoProps {
  id: string;
  label: string;
  placeholder: string;
  icon: ReactNode;
}

export function TextFieldAcesso({
  id,
  label,
  placeholder,
  icon,
}: TextFieldAcessoProps) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <div className={styles.control}>
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
        <input
          className={styles.input}
          id={id}
          name={id}
          placeholder={placeholder}
          autoComplete="off"
        />
      </div>
    </div>
  );
}
