export const CATEGORIAS_SETOR = ["Atendimento", "Acadêmico", "Financeiro"] as const;

export type CategoriaSetor = (typeof CATEGORIAS_SETOR)[number];

export interface Setor {
  id: string;
  nome: string;
  categorias: readonly CategoriaSetor[];
  descricaoCurta: string;
  localizacao?: string;
}
