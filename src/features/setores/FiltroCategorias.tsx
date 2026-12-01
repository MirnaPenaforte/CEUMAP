import type { CategoriaSetor } from "./setor";
import styles from "./Setores.module.css";

type Props = {
  categorias: readonly CategoriaSetor[];
  selecionada: CategoriaSetor | null;
  onSelecionar: (categoria: CategoriaSetor | null) => void;
};

export function FiltroCategorias({
  categorias,
  selecionada,
  onSelecionar,
}: Props) {
  const opcoes = [null, ...categorias];

  return (
    <div
      className={styles.filtros}
      role="group"
      aria-label="Filtrar por categoria"
    >
      {opcoes.map((categoria) => (
        <button
          key={categoria ?? "todos"}
          className={styles.chip}
          type="button"
          aria-pressed={categoria === selecionada}
          onClick={() => onSelecionar(categoria)}
        >
          {categoria ?? "Todos"}
        </button>
      ))}
    </div>
  );
}
