import type { Setor } from "./setor";

const LOCAL_PRINCIPAL_DEMONSTRATIVO = "Prédio Principal · 4 lojas do TV";
const HORARIO_COMERCIAL_DEMONSTRATIVO = "Seg a Sex · 8h–18h";

export const SETORES: readonly Setor[] = [
  {
    id: "apoio-ao-aluno",
    nome: "Apoio ao Aluno",
    categorias: ["Atendimento"],
    descricao:
      "Primeiro ponto de contato para dúvidas e orientações sobre a rotina acadêmica e os serviços da instituição.",
    localizacao: LOCAL_PRINCIPAL_DEMONSTRATIVO,
    horario: HORARIO_COMERCIAL_DEMONSTRATIVO,
  },
  {
    id: "central-de-matricula",
    nome: "Central de Matrícula",
    categorias: ["Atendimento"],
    descricao:
      "Atendimento para matrícula, rematrícula e solicitações ligadas à situação de matrícula do aluno.",
    localizacao: LOCAL_PRINCIPAL_DEMONSTRATIVO,
    horario: HORARIO_COMERCIAL_DEMONSTRATIVO,
  },
  {
    id: "central-de-atendimento-ao-aluno",
    nome: "Central de Atendimento ao Aluno",
    categorias: ["Atendimento", "Financeiro"],
    descricao:
      "Atendimento presencial para solicitações acadêmicas e questões financeiras do aluno.",
    localizacao: "Em frente à academia, ao lado do Central de Matrícula",
    horario: "Seg a Sex · 8h–17h",
  },
  {
    id: "achados-e-perdidos",
    nome: "Achados e Perdidos",
    categorias: ["Atendimento"],
    descricao: "Recebe objetos encontrados no campus e faz a devolução aos donos.",
    localizacao: "CEUMA II · 4º andar",
    horario: "7h–12h / 13h–21h",
  },
  {
    id: "biblioteca",
    nome: "Biblioteca",
    categorias: ["Acadêmico"],
    descricaoCurta: "Empréstimo de livros, sala de estudo e emissão de nada consta.",
    localizacao: "CEUMA III · 1º andar",
    // Sem horário no mock: o detalhe mostra "Não informado".
  },
  {
    id: "coordenacoes-de-curso",
    nome: "Coordenações de Curso",
    categorias: ["Acadêmico"],
    descricaoCurta: "Orientação acadêmica específica do seu curso.",
    localizacao: "Encontre no CEUMA II",
  },
];

/** Busca um setor pelo id. Retorna `undefined` se não existir. */
export function buscarSetorPorId(id: string): Setor | undefined {
  return SETORES.find((setor) => setor.id === id);
}
