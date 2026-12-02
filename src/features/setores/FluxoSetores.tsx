import { useEffect, useRef } from "react";
import { TelaDetalheSetor } from "./TelaDetalheSetor";
import { TelaSetores } from "./TelaSetores";
import { idLinkSetor, useRotaSetores } from "./useRotaSetores";

/**
 * Catálogo de setores + detalhe, trocando de tela pelo hash (sem recarregar).
 *
 * O catálogo continua montado (só escondido) enquanto o detalhe está aberto,
 * assim a busca e o filtro escolhidos não se perdem ao voltar.
 */
export function FluxoSetores() {
  const { setorId, voltar } = useRotaSetores();
  const anterior = useRef<string | null>(null);

  // Ao voltar ao catálogo, devolve o foco ao card que estava aberto.
  useEffect(() => {
    if (setorId === null && anterior.current !== null) {
      document.getElementById(idLinkSetor(anterior.current))?.focus();
    }
    anterior.current = setorId;
  }, [setorId]);

  return (
    <>
      <div hidden={setorId !== null}>
        <TelaSetores />
      </div>
      {setorId !== null && (
        <TelaDetalheSetor key={setorId} setorId={setorId} onVoltar={voltar} />
      )}
    </>
  );
}
