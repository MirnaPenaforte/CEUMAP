import { useState } from "react";
import { Button } from "./components/ui/Button";
import { WelcomeScreen } from "./features/acesso/WelcomeScreen";
import { TelaMapa } from "./features/mapa/TelaMapa";
import { TelaSetores } from "./features/setores/TelaSetores";

export default function App() {
  const [entrou, setEntrou] = useState(false);
  const [tela, setTela] = useState<"mapa" | "setores">("mapa");

  if (!entrou) {
    return <WelcomeScreen onEntrar={() => setEntrou(true)} />;
  }

  return (
    <>
      <nav
        aria-label="Navegação principal"
        style={{
          boxSizing: "border-box",
          display: "flex",
          gap: 8,
          maxWidth: 480,
          margin: "0 auto",
          padding: "16px 24px",
        }}
      >
        <Button
          variant={tela === "mapa" ? "primary" : "secondary"}
          style={{ flex: 1 }}
          aria-current={tela === "mapa" ? "page" : undefined}
          onClick={() => setTela("mapa")}
        >
          Mapa
        </Button>
        <Button
          variant={tela === "setores" ? "primary" : "secondary"}
          style={{ flex: 1 }}
          aria-current={tela === "setores" ? "page" : undefined}
          onClick={() => setTela("setores")}
        >
          Setores
        </Button>
      </nav>
      {tela === "mapa" ? <TelaMapa /> : <TelaSetores />}
    </>
  );
}
