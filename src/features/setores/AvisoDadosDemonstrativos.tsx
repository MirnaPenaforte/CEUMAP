import styles from "./AvisoDadosDemonstrativos.module.css";

export function AvisoDadosDemonstrativos() {
  return (
    <p className={styles.aviso} role="note">
      Dados demonstrativos: informações fictícias, sem confirmação oficial da instituição.
    </p>
  );
}
