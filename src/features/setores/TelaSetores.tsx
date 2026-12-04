import { useRef, useState } from "react";
import { TextField } from "../../components/ui/TextField";
import { AvisoDadosDemonstrativos } from "./AvisoDadosDemonstrativos";
import { EmptyState } from "./EmptyState";
import { FiltroCategorias } from "./FiltroCategorias";
import { SetorCard } from "./SetorCard";
import { CATEGORIAS_SETOR, type CategoriaSetor } from "./setor";
import { SETORES } from "./setores.mock";
import styles from "./Setores.module.css";

function normalizarBusca(texto: string) {
  return texto
    .trim()
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

export function TelaSetores() {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState<CategoriaSetor | null>(null);
  const campoBusca = useRef<HTMLInputElement>(null);
  const termo = normalizarBusca(busca);

  const resultados = SETORES.filter((setor) => {
    const camposPesquisaveis = [
      setor.nome,
      ...setor.categorias,
      setor.descricaoCurta,
      setor.localizacao,
      setor.horario,
    ];
    const correspondeAoTermo = camposPesquisaveis.some(
      (campo) => campo !== undefined && normalizarBusca(campo).includes(termo),
    );
    const correspondeACategoria =
      categoria === null || setor.categorias.includes(categoria);

    return correspondeAoTermo && correspondeACategoria;
  });

  function limparFiltros() {
    setBusca("");
    setCategoria(null);
    campoBusca.current?.focus();
  }

  return (
    <section className={styles.tela} aria-labelledby="titulo-setores">
      <header>
        <h1 id="titulo-setores" className={styles.titulo}>
          Setores
        </h1>
        <p className={styles.subtitulo}>
          Encontre o lugar certo, sem perder tempo.
        </p>
        <AvisoDadosDemonstrativos />
      </header>

      <div className={styles.busca}>
        <TextField
          ref={campoBusca}
          label="Buscar setores"
          placeholder="Digite o nome do setor"
          type="search"
          value={busca}
          onChange={(event) => setBusca(event.currentTarget.value)}
        />
      </div>

      <FiltroCategorias
        categorias={CATEGORIAS_SETOR}
        selecionada={categoria}
        onSelecionar={setCategoria}
      />

      <div className={styles.resultados}>
        {resultados.length > 0 ? (
          <>
            <p className={styles.contagem} role="status">
              {resultados.length === 1
                ? "1 setor encontrado"
                : `${resultados.length} setores encontrados`}
            </p>
            <ul className={styles.lista} role="list">
              {resultados.map((setor) => (
                <li key={setor.id}>
                  <SetorCard setor={setor} />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <EmptyState onLimpar={limparFiltros} />
        )}
      </div>
    </section>
  );
}
