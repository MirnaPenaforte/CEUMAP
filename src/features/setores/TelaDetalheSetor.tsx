import { useEffect, useRef } from "react";
import { SetorDetalhe } from "./SetorDetalhe";
import { SetorNaoEncontrado } from "./SetorNaoEncontrado";
import { buscarSetorPorId } from "./setores.mock";
import telaStyles from "./Setores.module.css";
import styles from "./SetorDetalhe.module.css";

interface Props {
  setorId: string;
  onVoltar: () => void;
}

/**
 * Tela de detalhe: botão de voltar + o setor (ou aviso de "não encontrado").
 */
export function TelaDetalheSetor({ setorId, onVoltar }: Props) {
  const raiz = useRef<HTMLElement>(null);
  const setor = buscarSetorPorId(setorId);

  // Ao abrir (ou trocar de setor), leva o foco ao começo da tela: leitores de
  // tela anunciam o nome do setor, a página volta ao topo e o primeiro Tab
  // cai no botão Voltar (que vem antes do título no DOM).
  useEffect(() => {
    raiz.current?.focus();
  }, [setorId]);

  return (
    <section
      ref={raiz}
      tabIndex={-1}
      aria-label={setor?.nome ?? "Setor não encontrado"}
      className={`${telaStyles.tela} ${styles.telaDetalhe}`}
    >
      <button type="button" className={styles.voltar} onClick={onVoltar}>
        <svg
          aria-hidden="true"
          width={20}
          height={20}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 5-7 7 7 7" />
        </svg>
        Voltar aos setores
      </button>

      {setor ? (
        <SetorDetalhe setor={setor} />
      ) : (
        <SetorNaoEncontrado onVoltar={onVoltar} />
      )}
    </section>
  );
}
