import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Rotas da feature de setores, pelo #hash (sem recarregar a página):
 *   #/setores        -> catálogo
 *   #/setores/<id>   -> detalhe do setor
 * Qualquer outro hash cai no catálogo.
 */
const HASH_CATALOGO = "#/setores";
const PREFIXO_DETALHE = `${HASH_CATALOGO}/`;

export const hrefCatalogo = HASH_CATALOGO;

export function hrefSetor(id: string) {
  return `${PREFIXO_DETALHE}${encodeURIComponent(id)}`;
}

/** Id do `<a>` do card no catálogo; usado para devolver o foco ao voltar. */
export function idLinkSetor(id: string) {
  return `setor-${id}`;
}

function lerSetorId(): string | null {
  const { hash } = window.location;
  if (!hash.startsWith(PREFIXO_DETALHE)) return null;

  const bruto = hash.slice(PREFIXO_DETALHE.length);
  if (bruto === "") return null;

  try {
    return decodeURIComponent(bruto);
  } catch {
    // Hash com escape inválido (ex.: "%E0%A4%A"): usa o texto como veio.
    return bruto;
  }
}

/**
 * Lê o setor selecionado pelo hash da URL.
 * - `setorId === null`: catálogo.
 * - `voltar()`: volta ao catálogo. Se a pessoa chegou pelo catálogo, usa o
 *   histórico (o botão do navegador e o botão da tela ficam iguais); se abriu
 *   o link direto, troca o hash por `#/setores` sem empilhar histórico.
 */
export function useRotaSetores() {
  const [setorId, setSetorId] = useState<string | null>(lerSetorId);
  const atual = useRef(setorId);
  const veioDoCatalogo = useRef(false);

  useEffect(() => {
    const aoMudar = () => {
      const proximo = lerSetorId();

      // A entrada anterior do histórico é o catálogo só se vimos catálogo -> detalhe.
      // Detalhe -> detalhe (URL editada à mão) não conta.
      veioDoCatalogo.current = atual.current === null && proximo !== null;

      atual.current = proximo;
      setSetorId(proximo);
    };

    window.addEventListener("hashchange", aoMudar);
    return () => window.removeEventListener("hashchange", aoMudar);
  }, []);

  const voltar = useCallback(() => {
    if (veioDoCatalogo.current) window.history.back();
    else window.location.replace(HASH_CATALOGO);
  }, []);

  return { setorId, voltar };
}
