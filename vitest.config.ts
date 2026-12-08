import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    // Evita falha no CI enquanto ainda não existem testes
    passWithNoTests: true,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      reporter: ['text', 'html', 'lcov'],
    },
    benchmark: {
      include: ['benchmarks/**/*.bench.ts'],
    },
  },
});
