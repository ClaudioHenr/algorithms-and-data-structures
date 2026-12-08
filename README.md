# Algorithms and Data Structures

Implementações, análises e documentação de algoritmos e estruturas de dados em **TypeScript + Node.js**.

> 🚧 Projeto em fase de estruturação — nenhuma implementação disponível ainda.

## Stack

| Ferramenta     | Função                        |
| -------------- | ----------------------------- |
| TypeScript     | Linguagem principal           |
| Node.js (≥ 22) | Ambiente de execução          |
| npm            | Gerenciamento de dependências |
| Vitest         | Testes automatizados          |
| ESLint         | Análise estática              |
| Prettier       | Formatação                    |
| Vitest bench   | Benchmarks                    |
| GitHub Actions | Integração contínua           |

## Estrutura

```
├── docs/            # Conceitos, complexidade e glossário
├── src/
│   ├── algorithms/        # searching, sorting, graph, string, mathematical, optimization
│   ├── data-structures/   # linear, trees, hashing, graphs, spatial, specialized
│   └── applications/      # Aplicações práticas
├── tests/           # Espelha a estrutura de src/
├── benchmarks/      # Análises de desempenho
└── scripts/         # Scripts utilitários
```

## Padrão de cada implementação

| Item      | Objetivo                   |
| --------- | -------------------------- |
| Código    | Implementação independente |
| README    | Explicação técnica         |
| Testes    | Validação de funcionamento |
| Benchmark | Análise de desempenho      |
| Exemplos  | Demonstração de utilização |

Regras:

- Implementações do zero, sem bibliotecas que resolvam o problema.
- Uso de generics quando fizer sentido.
- Separação entre lógica e execução dos exemplos.
- Testes para casos normais, extremos e inválidos.
- Documentação das complexidades Big O.

## Comandos

```bash
nvm use               # seleciona a versão do Node definida em .nvmrc
npm ci                # instala as dependências

npm run lint          # análise estática (ESLint)
npm run lint:fix      # corrige automaticamente o que for possível
npm run typecheck     # checagem de tipos com o compilador
npm run format        # formata o código (Prettier)
npm run format:check  # verifica a formatação
npm test              # executa os testes
npm run test:watch    # testes em modo observação
npm run test:coverage # testes com relatório de cobertura
npm run bench         # executa os benchmarks
```

## Análise estática e formatação

O ESLint (flat config) usa `typescript-eslint` no modo **`strictTypeChecked` + `stylisticTypeChecked`**, que utiliza as informações de tipo do `tsconfig.json`. A formatação fica a cargo do Prettier; o `eslint-config-prettier` desativa as regras do ESLint que conflitariam com ele.

## Integração contínua

A cada push e pull request para `main`, o GitHub Actions executa lint, typecheck, verificação de formatação e testes.

## Contribuindo

Veja [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

[MIT](LICENSE) © Claudio Henrique N. de Oliveira
