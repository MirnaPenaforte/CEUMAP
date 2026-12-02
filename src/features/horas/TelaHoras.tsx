import { Button } from "../../components/ui/Button";
import {
  certificadosMock,
  HORAS_CONCLUIDAS,
  HORAS_TOTAIS,
} from "./horas.mock";
import styles from "./Horas.module.css";

const raio = 54;
const circunferencia = 2 * Math.PI * raio;
const proporcao = HORAS_CONCLUIDAS / HORAS_TOTAIS;
const deslocamento = circunferencia * (1 - proporcao);
const percentualCompleto = Math.floor(proporcao * 100);

interface TelaHorasProps {
  onAdicionarCertificado: () => void;
}

export function TelaHoras({ onAdicionarCertificado }: TelaHorasProps) {
  return (
    <section className={styles.tela} aria-labelledby="horas-titulo">
      <header className={styles.cabecalho}>
        <h1 id="horas-titulo">Horas complementares</h1>
        <p>Cada experiência conta.</p>
      </header>

      <div className={styles.cardProgresso}>
        <div className={styles.grafico}>
          <svg
            className={styles.rosca}
            viewBox="0 0 132 132"
            aria-hidden="true"
          >
            <circle
              cx="66"
              cy="66"
              r={raio}
              fill="none"
              stroke="rgb(216 230 250 / 16%)"
              strokeWidth="10"
            />
            <circle
              cx="66"
              cy="66"
              r={raio}
              fill="none"
              stroke="var(--color-gold)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${circunferencia} ${circunferencia}`}
              strokeDashoffset={deslocamento}
              transform="rotate(-90 66 66)"
            />
          </svg>

          <p className={styles.totalGrafico}>
            <strong>{HORAS_CONCLUIDAS}h</strong>
            <span>de {HORAS_TOTAIS}h</span>
          </p>
        </div>

        <div className={styles.resumo}>
          <h2>Falta pouco!</h2>
          <p>Você já tem {HORAS_CONCLUIDAS}h. Continue somando experiências.</p>
          <span className={styles.percentual}>{percentualCompleto}% completo</span>
        </div>
      </div>

      <p className={styles.aviso}>
        ⚠️ Resumo ilustrativo com dados fictícios. Não é um documento oficial.
      </p>

      <section className={styles.certificados} aria-labelledby="certificados-titulo">
        <header className={styles.cabecalhoCertificados}>
          <h2 id="certificados-titulo">Meus certificados</h2>
          <span>{certificadosMock.length} anexos</span>
        </header>

        <ul className={styles.lista}>
          {certificadosMock.map(({ id, titulo, categoria, horas, status }) => (
            <li key={id} className={styles.certificado}>
              <span className={styles.iconePdf}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 3h8l4 4v14H6z" />
                  <path d="M14 3v5h4M9 12h6M9 16h6" />
                </svg>
                <span>PDF</span>
              </span>

              <div className={styles.dadosCertificado}>
                <h3>{titulo}</h3>
                <p>{categoria} · {horas}h</p>
              </div>

              <span
                className={`${styles.status} ${
                  status === "Validado" ? styles.validado : styles.emAnalise
                }`}
              >
                {status}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.acoes}>
        <Button onClick={onAdicionarCertificado}>
          + Adicionar certificado
        </Button>
      </div>
    </section>
  );
}
