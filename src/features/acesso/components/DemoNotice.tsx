import styles from "./DemoNotice.module.css";

export function DemoNotice() {
  return (
    <aside className={styles.notice} role="note">
      <svg
        className={styles.icon}
        aria-hidden="true"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </svg>
      <p className={styles.text}>
        Acesso demonstrativo: o RA e a data são apenas exemplos. Nada será validado nem enviado, e não existe login real.
      </p>
    </aside>
  );
}
