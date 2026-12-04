import { useId } from "react";
import type { Setor } from "./setor";
import telaStyles from "./Setores.module.css";
import styles from "./SetorDetalhe.module.css";

const NAO_INFORMADO = "Não informado";

/**
 * Apresentação de um setor. Só recebe o `setor` e desenha; não sabe de rota,
 * busca nem botão de voltar, então pode ser reaproveitado em outras telas.
 *
 * Campos exibidos: nome, categorias, descrição, local e horário.
 */
export function SetorDetalhe({ setor }: { setor: Setor }) {
  const tituloId = useId();

  const campos = [
    { rotulo: "Local", valor: setor.localizacao },
    { rotulo: "Horário de atendimento", valor: setor.horario },
  ];

  return (
    <article className={styles.detalhe} aria-labelledby={tituloId}>
      <header className={styles.cabecalho}>
        <h1 id={tituloId} className={styles.titulo}>
          {setor.nome}
        </h1>
        <div className={telaStyles.tags}>
          {setor.categorias.map((categoria) => (
            <span className={telaStyles.tag} key={categoria}>
              {categoria}
            </span>
          ))}
        </div>
      </header>

      {setor.descricao && <p className={styles.descricao}>{setor.descricao}</p>}

      <dl className={styles.campos}>
        {campos.map(({ rotulo, valor }) => (
          <div className={styles.campo} key={rotulo}>
            <dt className={styles.rotulo}>{rotulo}</dt>
            <dd className={valor ? styles.valor : styles.valorAusente}>
              {valor ?? NAO_INFORMADO}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
