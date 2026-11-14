# Recuperação do lockfile MCP

Esta PR temporária dispara o workflow de geração de lockfile com pnpm 10.18.3 e Node 24. O resultado será reconciliado à branch main e comprovado com `pnpm install --frozen-lockfile`. Não altera o deploy da VPS.
