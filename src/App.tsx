import { useEffect, useState } from "react";
import { Button } from "./components/ui/Button";
import { WelcomeScreen } from "./features/acesso/WelcomeScreen";
import { TelaHoras } from "./features/horas/TelaHoras";
import { TelaMapa } from "./features/mapa/TelaMapa";
import { FluxoSetores } from "./features/setores/FluxoSetores";

type Tela = "mapa" | "setores" | "horas";

function lerTela(): Tela {
  const hash = window.location.hash;

  if (hash === "#/horas") {
    return "horas";
  }

  return hash === "#/setores" || hash.startsWith("#/setores/")
    ? "setores"
    : "mapa";
}

export default function App() {
  const [tela, setTela] = useState<Tela>(lerTela);
  const [entrou, setEntrou] = useState(false);

  useEffect(() => {
    const aoMudarHash = () => setTela(lerTela());
    window.addEventListener("hashchange", aoMudarHash);
    return () => window.removeEventListener("hashchange", aoMudarHash);
  }, []);

  function navegar(destino: Tela) {
    setTela(destino);
    window.location.hash = `#/${destino}`;
  }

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
          onClick={() => navegar("mapa")}
        >
          Mapa
        </Button>
        <Button
          variant={tela === "setores" ? "primary" : "secondary"}
          style={{ flex: 1 }}
          aria-current={tela === "setores" ? "page" : undefined}
          onClick={() => navegar("setores")}
        >
          Setores
        </Button>
        <Button
          variant={tela === "horas" ? "primary" : "secondary"}
          style={{ flex: 1 }}
          aria-current={tela === "horas" ? "page" : undefined}
          onClick={() => navegar("horas")}
        >
          Horas
        </Button>
      </nav>

      {tela === "mapa" && <TelaMapa />}
      {tela === "setores" && <FluxoSetores />}
      {tela === "horas" && (
        <TelaHoras
          onAdicionarCertificado={() => alert("Em breve: adicionar certificado!")}
        />
      )}
    </>
  );
}
