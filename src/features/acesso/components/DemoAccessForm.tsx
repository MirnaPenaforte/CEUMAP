import { FileText, User } from "lucide-react";
import { ButtonAcesso } from "./ButtonAcesso";
import { DemoNotice } from "./DemoNotice";
import { TextFieldAcesso } from "./TextFieldAcesso";
import styles from "./DemoAccessForm.module.css";

interface DemoAccessFormProps {
  onEntrar: () => void;
}

export function DemoAccessForm({ onEntrar }: DemoAccessFormProps) {
  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        onEntrar();
      }}
    >
      <div className={styles.fields}>
        <TextFieldAcesso
          id="ra-demo"
          label="RA (Registro Acadêmico)"
          placeholder="Digite seu RA"
          icon={<User aria-hidden="true" />}
        />
        <TextFieldAcesso
          id="data-nascimento-demo"
          label="Data de Nascimento"
          placeholder="DD/MM/AAAA"
          icon={<FileText aria-hidden="true" />}
        />
      </div>

      <DemoNotice />

      <ButtonAcesso className={styles.submit} type="submit">
        Entrar
      </ButtonAcesso>

      <p className={styles.help}>
        Problemas para acessar?
        <br />
        Fale com o Apoio ao Aluno
      </p>
    </form>
  );
}
