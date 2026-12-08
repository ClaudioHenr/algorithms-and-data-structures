# Contribuindo

Este documento define o padrão de desenvolvimento do projeto.

## Ambiente

- Node.js 22 (versão definida em `.nvmrc` — use `nvm use` na raiz do projeto)
- npm

```bash
npm ci
```

## Padrão de cada implementação

Toda implementação deve conter:

| Item      | Objetivo                   | Local                                |
| --------- | -------------------------- | ------------------------------------ |
| Código    | Implementação independente | `src/`                               |
| README    | Explicação técnica         | Junto ao código, em `src/`           |
| Testes    | Validação de funcionamento | `tests/` (espelhando `src/`)         |
| Benchmark | Análise de desempenho      | `benchmarks/` (espelhando `src/`)    |
| Exemplos  | Demonstração de utilização | Separados da lógica da implementação |

## Regras

- Implementações do zero, sem bibliotecas que resolvam o problema.
- Uso de generics quando fizer sentido.
- Separação entre lógica e execução dos exemplos.
- Testes para casos normais, extremos e inválidos.
- Documentação das complexidades Big O (tempo e espaço).

## Convenções de arquivos

- Testes: `*.test.ts` dentro de `tests/`.
- Benchmarks: `*.bench.ts` dentro de `benchmarks/`.

## Antes de abrir um Pull Request

Todos os comandos abaixo devem passar — são os mesmos executados no CI:

```bash
npm run lint
npm run typecheck
npm run format:check
npm test
```
