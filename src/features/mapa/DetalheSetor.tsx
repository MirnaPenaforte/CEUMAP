import { useId, useLayoutEffect, useRef, useState } from "react";
import { Button } from "../../components/ui/Button";
import type { Setor } from "../setores/setor";
import styles from "./DetalheSetor.module.css";

interface DetalheSetorProps {
  setor: Setor;
  numeroPino?: number;
  onFechar: () => void;
  onSelecionar: () => void;
}

function Clock({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function X({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="m18 6-12 12M6 6l12 12" />
    </svg>
  );
}

// Nestes registros do mock, descricaoCurta guarda o local
// e localizacao guarda o horário.
const SETORES_COM_HORARIO = new Set([
  "apoio-ao-aluno",
  "central-de-matricula",
  "central-de-atendimento-ao-aluno",
  "achados-e-perdidos",
]);

export function DetalheSetor({
  setor,
  numeroPino,
  onFechar,
  onSelecionar,
}: DetalheSetorProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tituloId = useId();
  const detalhesId = useId();
  const [detalhesAbertos, setDetalhesAbertos] = useState(false);

  const temHorarioNoMock = SETORES_COM_HORARIO.has(setor.id);
  const local = temHorarioNoMock ? setor.descricaoCurta : setor.localizacao;
  const horario = temHorarioNoMock ? setor.localizacao : undefined;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={tituloId}
      onCancel={(evento) => {
        evento.preventDefault();
        onFechar();
      }}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) onFechar();
      }}
    >
      <div className={styles.card}>
        <span className={styles.puxador} aria-hidden="true" />

        <button
          type="button"
          className={styles.fechar}
          aria-label="Fechar detalhes do setor"
          onClick={onFechar}
          autoFocus
        >
          <X size={20} />
        </button>

        <h2 id={tituloId} className={styles.titulo}>{setor.nome}</h2>
        {local && <p className={styles.local}>{local}</p>}

        <p className={styles.horario}>
          <Clock size={18} />
          {horario ?? "Horário não informado"}
        </p>

        <div id={detalhesId} hidden={!detalhesAbertos}>
          <p>{setor.categorias.join(" · ")}</p>
          {!temHorarioNoMock && <p>{setor.descricaoCurta}</p>}
        </div>

        {numeroPino !== undefined && (
          <div className={styles.trajeto}>
            <h3>Trajeto Ilustrativo</h3>
            <p>Saia da entrada principal e siga em direção ao pino {numeroPino}.</p>
          </div>
        )}

        <div className={styles.acoes}>
          <Button
            variant="primary"
            aria-expanded={detalhesAbertos}
            aria-controls={detalhesId}
            onClick={() => setDetalhesAbertos((abertos) => !abertos)}
          >
            {detalhesAbertos ? "Ocultar detalhes" : "Ver detalhes"}
          </Button>
          <Button variant="secondary" onClick={onSelecionar}>
            Selecionar
          </Button>
        </div>
      </div>
    </dialog>
  );
}
