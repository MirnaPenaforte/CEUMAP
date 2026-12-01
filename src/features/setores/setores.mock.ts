import type { Setor } from "./setor";

export const SETORES: readonly Setor[] = [
  {
    id: "apoio-ao-aluno",
    nome: "Apoio ao Aluno",
    categorias: ["Atendimento"],
    descricaoCurta: "Prédio Principal · 4 lojas do TV",
    localizacao: "Seg a Sex · 8h–18h",
  },
  {
    id: "central-de-matricula",
    nome: "Central de Matrícula",
    categorias: ["Atendimento"],
    descricaoCurta: "Prédio Principal · 4 lojas do TV",
    localizacao: "Seg a Sex · 8h–18h",
  },
  {
    id: "central-de-atendimento-ao-aluno",
    nome: "Central de Atendimento ao Aluno",
    categorias: ["Atendimento", "Financeiro"],
    descricaoCurta: "Em frente à academia, ao lado do Central de Matrícula",
    localizacao: "Seg a Sex · 8h–17h",
  },
  {
    id: "achados-e-perdidos",
    nome: "Achados e Perdidos",
    categorias: ["Atendimento"],
    descricaoCurta: "CEUMA II · 4º andar",
    localizacao: "7h–12h / 13h–21h",
  },
  {
    id: "biblioteca",
    nome: "Biblioteca",
    categorias: ["Acadêmico"],
    descricaoCurta: "Empréstimo de livros, sala de estudo e emissão de nada consta.",
    localizacao: "CEUMA III · 1º andar",
  },
  {
    id: "coordenacoes-de-curso",
    nome: "Coordenações de Curso",
    categorias: ["Acadêmico"],
    descricaoCurta: "Orientação acadêmica específica do seu curso.",
    localizacao: "Encontre no CEUMA II",
  },
];
