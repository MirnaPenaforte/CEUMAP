import { DemoAccessForm } from "./components/DemoAccessForm";
import { WelcomeHeader } from "./components/WelcomeHeader";
import styles from "./WelcomeScreen.module.css";

export function WelcomeScreen() {
  return (
    <main className={styles.viewport}>
      <div className={styles.screen}>
        <WelcomeHeader />
        <section className={styles.card} aria-label="Acesso demonstrativo">
          <DemoAccessForm />
        </section>
      </div>
    </main>
  );
}
