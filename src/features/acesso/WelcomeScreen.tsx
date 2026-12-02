import { DemoAccessForm } from "./components/DemoAccessForm";
import { WelcomeHeader } from "./components/WelcomeHeader";
import styles from "./WelcomeScreen.module.css";

interface WelcomeScreenProps {
  onEntrar: () => void;
}

export function WelcomeScreen({ onEntrar }: WelcomeScreenProps) {
  return (
    <main className={styles.viewport}>
      <div className={styles.screen}>
        <WelcomeHeader />
        <section className={styles.card} aria-label="Acesso demonstrativo">
          <DemoAccessForm onEntrar={onEntrar} />
        </section>
      </div>
    </main>
  );
}
