# Detalhe do setor — guia de integração

## O que foi feito

Ao tocar num setor do catálogo, abre uma tela com os dados dele. Dá para voltar ao catálogo sem recarregar a aplicação. Se o setor não existir, aparece um aviso com saída para o catálogo.

A tela vem do `#hash` da URL, igual à navegação principal:

| URL | Tela |
|---|---|
| `/#/setores` (ou qualquer outro hash) | Catálogo |
| `/#/setores/<id>` | Detalhe do setor (ex.: `/#/setores/biblioteca`) |
| `/#/setores/<id inexistente>` | "Setor não encontrado" |

## Campos exibidos (mockados)

Nome, categorias, descrição, local e horário de atendimento. `descricao`, `local` e `horario` são opcionais em `Setor` (`setor.ts`); se faltar `local` ou `horario`, o detalhe mostra "Não informado". Hoje a Biblioteca e as Coordenações de Curso não têm horário no mock, e servem de exemplo desse caso.

## Arquivos (`src/features/setores/`)

| Arquivo | Função |
|---|---|
| `FluxoSetores.tsx` | Junta catálogo + detalhe. É o que o `App.tsx` renderiza. Mantém o catálogo montado (escondido) para não perder busca/filtro. |
| `useRotaSetores.ts` | Lê o setor do hash e oferece `voltar()`. Também exporta `hrefSetor(id)`. |
| `TelaDetalheSetor.tsx` | Botão "Voltar aos setores" + `SetorDetalhe` ou `SetorNaoEncontrado`. |
| `SetorDetalhe.tsx` | Componente reutilizável: recebe um `setor` e só desenha. Não conhece rota nem botão de voltar. |
| `SetorNaoEncontrado.tsx` | Aviso para id inexistente. |
| `SetorCard.tsx` | O nome do setor agora é um link (`href="#/setores/<id>"`) que cobre o card inteiro. |
| `setores.mock.ts` | Ganhou `buscarSetorPorId(id)` e os campos novos. |

## Como funciona o voltar

- Veio do catálogo: o botão usa o histórico (`history.back()`), então botão da tela e botão do navegador se comportam igual e não empilham entradas.
- Abriu um link direto: o botão troca o hash por `#/setores` (`location.replace`).
- Ao voltar, o foco retorna ao card que estava aberto.

## Atenção ao integrar com a navegação principal

`useRotaHash` (`navegacao/`) só aceita hashes iguais ao id de um destino (`#/mapa`, `#/inicio`...). Um hash como `#/setores/biblioteca` cai em Início se `FluxoSetores` for colocado dentro do `AppNavegavel`. Antes de encaixar, é preciso combinar com o grupo o prefixo da rota (por exemplo `#/mapa/<id>`) e ajustar `useRotaHash` para olhar só o primeiro trecho do hash. Hoje o `App.tsx` renderiza `FluxoSetores` direto, sem a navegação principal.

## Checklist de aceite

- [ ] Tocar em setores diferentes mostra o nome, o local e o horário de cada um
- [ ] "Voltar aos setores" e o botão voltar do navegador retornam ao catálogo sem recarregar
- [ ] Busca e filtro continuam como estavam ao voltar
- [ ] `/#/setores/xyz` mostra "Setor não encontrado" com botão para o catálogo
- [ ] Tab/Enter funcionam: abrir o card, e Tab leva ao "Voltar aos setores"
- [ ] Em 320 px de largura não há rolagem horizontal
