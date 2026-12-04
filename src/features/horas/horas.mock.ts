export interface Certificado {
  id: string;
  titulo: string;
  categoria: string;
  horas: number;
  status: "Validado" | "Em análise";
}

export const certificadosMock: Certificado[] = [
  {
    id: "semana-de-enfermagem",
    titulo: "Semana de Enfermagem",
    categoria: "Evento",
    horas: 20,
    status: "Validado",
  },
  {
    id: "projeto-de-educacao-em-saude",
    titulo: "Projeto de educação em saúde",
    categoria: "Extensão",
    horas: 25,
    status: "Validado",
  },
  {
    id: "introducao-a-pesquisa-cientifica",
    titulo: "Introdução à pesquisa científica",
    categoria: "Curso",
    horas: 10,
    status: "Em análise",
  },
];

export const HORAS_TOTAIS = 120;
export const HORAS_CONCLUIDAS = 45;
