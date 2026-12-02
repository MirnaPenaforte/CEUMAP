import mapaIlustracao from "../assets/mapa-ilustracao.svg";
import styles from "./WelcomeHeader.module.css";

export function WelcomeHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <h1 className={styles.title}>CEUMAP</h1>
        <p className={styles.subtitle}>CAMPUS RENASCENÇA</p>
      </div>
      <img
        className={styles.illustration}
        src={mapaIlustracao}
        alt="Mapa dobrado com um marcador de localização dourado"
      />
    </header>
  );
}
