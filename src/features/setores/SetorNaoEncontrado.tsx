import { Button } from "../../components/ui/Button";
import styles from "./Setores.module.css";

/**
 * Mostrado quando o id da URL (#/setores/<id>) não existe no catálogo.
 * Segue o mesmo visual do EmptyState da busca.
 */
export function SetorNaoEncontrado({ onVoltar }: { onVoltar: () => void }) {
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

      <div className={styles.vazioMensagem}>
        <h1 className={styles.vazioTitulo}>Setor não encontrado</h1>
        <p className={styles.vazioTexto}>
          O endereço pode estar incorreto ou o setor não existe mais. Volte à
          lista para escolher outro.
        </p>
      </div>

      <Button variant="primary" onClick={onVoltar}>
        Ver todos os setores
      </Button>
    </div>
  );
}
