import type { Setor } from "./setor";
import { hrefSetor, idLinkSetor } from "./useRotaSetores";
import styles from "./Setores.module.css";

function ChevronRight({ size }: { size: number }) {
  return (
    <svg
      className={styles.cardSeta}
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}

export function SetorCard({ setor }: { setor: Setor }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardConteudo}>
        <h2 className={styles.cardTitulo}>
          {/* O link cobre o card inteiro (ver .cardLink::after no CSS). */}
          <a
            id={idLinkSetor(setor.id)}
            className={styles.cardLink}
            href={hrefSetor(setor.id)}
          >
            {setor.nome}
          </a>
        </h2>
        <div className={styles.tags}>
          {setor.categorias.map((categoria) => (
            <span className={styles.tag} key={categoria}>
              {categoria}
            </span>
          ))}
        </div>
        {setor.descricaoCurta && (
          <p className={styles.cardTexto}>{setor.descricaoCurta}</p>
        )}
        {setor.localizacao && (
          <p className={styles.cardTexto}>{setor.localizacao}</p>
        )}
        {setor.horario && <p className={styles.cardTexto}>{setor.horario}</p>}
      </div>
      <ChevronRight size={20} />
    </article>
  );
}
