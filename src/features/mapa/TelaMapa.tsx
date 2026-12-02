import { useState } from "react";
import { TextField } from "../../components/ui/TextField";
import { AvisoDadosDemonstrativos } from "../setores/AvisoDadosDemonstrativos";
import { buscarSetorPorId } from "../setores/setores.mock";
import { DetalheSetor } from "./DetalheSetor";
import styles from "./Mapa.module.css";

const PLANTA = `${import.meta.env.BASE_URL}mapas/Planta esquemática · não georreferenciada.png`;

const ENTRADA_PRINCIPAL = { top: "97%", left: "50%" };

const PINOS = [
  { numero: 1, id: "apoio-ao-aluno", nome: "Apoio ao Aluno", top: "50.50%", left: "60.00%", cor: "atendimento" },
  { numero: 2, id: "central-de-matricula", nome: "Central de Matrícula", top: "43.53%", left: "34.36%", cor: "atendimento" },
  { numero: 3, id: "central-de-atendimento-ao-aluno", nome: "Central de Atendimento ao Aluno", top: "43.53%", left: "22.56%", cor: "atendimento" },
  { numero: 4, id: "achados-e-perdidos", nome: "Achados e Perdidos", top: "23.13%", left: "87.95%", cor: "servicos" },
  { numero: 5, id: "biblioteca", nome: "Biblioteca", top: "18.41%", left: "44.36%", cor: "academico" },
  { numero: 6, id: "coordenacoes-de-curso", nome: "Coordenações de Curso", top: "21.39%", left: "74.87%", cor: "academico" },
] as const;

function normalizar(texto: string) {
  return texto.trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/\p{M}/gu, "");
}

export function TelaMapa() {
  const [busca, setBusca] = useState("");
  const [setorId, setSetorId] = useState<string | null>(null);
  const [cardAberto, setCardAberto] = useState(false);
  const termo = normalizar(busca);
  const pinosCorrespondentes = PINOS.filter(({ nome }) => normalizar(nome).includes(termo));
  const setorSelecionado = setorId ? buscarSetorPorId(setorId) ?? null : null;
  const pinoSelecionado = PINOS.find(({ id }) => id === setorSelecionado?.id);

  function abrirSetor(id: string) {
    setSetorId(id);
    setCardAberto(true);
  }

  function fecharCard() {
    setCardAberto(false);
  }

  return (
    <section className={styles.tela} aria-labelledby="titulo-mapa">
      <header className={styles.cabecalho}>
        <h1 id="titulo-mapa">Mapa do campus</h1>
        <p>Campus Renascença</p>
      </header>

      <div className={styles.busca}>
        <AvisoDadosDemonstrativos />
      </div>

      <div className={styles.busca}>
        <TextField
          className={styles.campo}
          label="Buscar setores"
          type="search"
          placeholder="Para onde você quer ir?"
          value={busca}
          onChange={(evento) => {
            setBusca(evento.target.value);
            setSetorId(null);
            setCardAberto(false);
          }}
        />
      </div>

      <p className={styles.aviso}>⚠️ Rota Ilustrativa (Sem GPS)</p>

      <div className={styles.mapa}>
        <img
          className={styles.planta}
          src={PLANTA}
          alt="Planta esquemática do campus Renascença"
        />
        {pinoSelecionado && (
          <svg
            className={styles.rota}
            viewBox="0 0 100 100"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={[
                `M ${parseFloat(ENTRADA_PRINCIPAL.left)} ${parseFloat(ENTRADA_PRINCIPAL.top)}`,
                `L ${parseFloat(pinoSelecionado.left)} ${parseFloat(pinoSelecionado.top)}`,
              ].join(" ")}
              fill="none"
              stroke="var(--color-navy, #0b2a5b)"
              strokeWidth={3}
              strokeDasharray="6 6"
            />
          </svg>
        )}
        {PINOS.map((pino) => (
          <button
            key={pino.id}
            className={styles.pino}
            data-cor={pino.cor}
            type="button"
            style={{ top: pino.top, left: pino.left }}
            aria-label={`${pino.numero}. ${pino.nome}`}
            aria-haspopup="dialog"
            disabled={!pinosCorrespondentes.includes(pino)}
            onClick={(evento) => {
              evento.currentTarget.focus();
              abrirSetor(pino.id);
            }}
          >
            {pino.numero}
          </button>
        ))}
      </div>

      <p className={styles.status} aria-live="polite">
        {pinosCorrespondentes.length === 0
          ? "Nenhum setor encontrado."
          : setorSelecionado?.nome ?? "Toque nos números para ver o setor."}
      </p>
      {cardAberto && setorSelecionado && (
        <DetalheSetor
          key={setorSelecionado.id}
          setor={setorSelecionado}
          numeroPino={pinoSelecionado?.numero}
          onFechar={fecharCard}
          onSelecionar={fecharCard}
        />
      )}
    </section>
  );
}
