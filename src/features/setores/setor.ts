export const CATEGORIAS_SETOR = ["Atendimento", "Acadêmico", "Financeiro"] as const;

export type CategoriaSetor = (typeof CATEGORIAS_SETOR)[number];

export interface Setor {
  id: string;
  nome: string;
  categorias: readonly CategoriaSetor[];
  /** Resumo curto usado no catálogo, quando houver. */
  descricaoCurta?: string;
  /** Descrição complementar exibida nos detalhes, quando houver. */
  descricao?: string;
  localizacao?: string;
  horario?: string;
}
