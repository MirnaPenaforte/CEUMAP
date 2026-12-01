import { Button } from "../../components/ui/Button";
import styles from "./Setores.module.css";

type EmptyStateProps = {
  onLimpar: () => void;
};

export function EmptyState({ onLimpar }: EmptyStateProps) {
  return (
    <div className={styles.vazio}>
      <svg
        className={styles.vazioIcone}
        aria-hidden="true"
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
      >
        <circle cx={10.5} cy={10.5} r={7.5} />
        <path d="m16 16 5 5" />
      </svg>

      <div className={styles.vazioMensagem} role="status">
        <h2 className={styles.vazioTitulo}>Nenhum setor encontrado</h2>
        <p className={styles.vazioTexto}>
          Tente outro termo, como “biblioteca”.
        </p>
      </div>

      <Button variant="secondary" onClick={onLimpar}>
        Limpar busca
      </Button>
    </div>
  );
}
