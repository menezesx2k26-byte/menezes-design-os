# Menezes Design OS — ferramentas reais para agentes

Este monorepo mantém a **origem** das ferramentas. O domínio `https://design.menezesdev.tech` publica um servidor **MCP Streamable HTTP** em `/mcp`, não um navegador público de repositórios.

## Operações disponíveis

| Ferramenta | Operação real |
| --- | --- |
| `design_route` | Selecionar lead e até dois especialistas para estratégia, componentes, movimento, seções, crítica ou acessibilidade |
| `design_tokens` | Entregar os tokens CSS e valores do tema Orbit, Atelier, Civic ou Ritual |
| `design_catalog` | Localizar componentes próprios e referências externas verificáveis |
| `design_component` | Entregar TSX e CSS de componentes **próprios**, allowlisted e autenticados |
| `design_quality_audit` | Avaliar dez gates de modo fail-closed; estado desconhecido não vira aprovado |
| `design_quality_criteria` | Fornecer critérios de qualidade verificáveis |
| `design_plan` | Construir checklist de implementação com framework, tipo de produto e restrições preservadas |

As operações são somente leitura: sem terminal arbitrário, Git write, instalação de dependências, deploy ou abertura anônima de código. Bibliotecas de terceiros são referências e **não** componentes revendidos ou copiados.

## Conexões

Descoberta pública (sem dados privados): `https://design.menezesdev.tech/agent.json`.

**HTTPS MCP**: `https://design.menezesdev.tech/mcp` com cabeçalho `Authorization: Bearer ...`. O segredo vive fora do Git em `/opt/menezes-design-os/private/agent-mcp-token` na VPS Hostinger 2135319. Injete a credencial pelo cofre/ambiente do agente; jamais commit, log ou prompt.

**Codex no computador Pichau (verificado):** entrada global `menezes-design-os` com transporte stdio; inicia `ssh.exe -T` para o usuário restrito `designmcp@179.236.241.135`. A chave ED25519 local `~/.ssh/design_os_mcp_limited_20261114` é aceita apenas com `restrict,command=/usr/local/libexec/designmcp-stdio` no SSH. A conta não ganha shell nem Docker geral: `sudoers` só libera o comando fixo `docker exec -i design-os-agent-mcp node /srv/stdio.cjs`.

**Antigravity (configuração gravada, não verificada no aplicativo):** definição de mesmo servidor stdio em `~/.gemini/config/mcp_config.json` com backup `.backup-20261114`. A aplicação precisa carregar/atualizar as configurações; não presumir que a interface já descobriu as ferramentas.

Exemplo portátil para outros agentes, sem credencial literal:

```json
{
  "mcpServers": {
    "menezes-design-os": {
      "serverUrl": "https://design.menezesdev.tech/mcp",
      "headers": {"Authorization": "Bearer YOUR_SECRET_FROM_VAULT"}
    }
  }
}
```

Os clientes variam no formato (Codex usa `codex mcp add --url ... --bearer-token-env-var ...`; Antigravity remoto usa `serverUrl`). Não confundir a rota HTTPS autenticada com a rota SSH limitada.

## Isolamento e operação

A VPS executa `node:24-alpine`, container `design-os-agent-mcp`, usuário 1000, root filesystem read-only, sem porta publicada no host, rede compartilhada apenas com Caddy; token em arquivo montado somente leitura; rate limit e verificação Host/Origin/bearer, corpo limitado. Caddy encaminha apenas `/mcp`, `/agent.json`, `/healthz` ao MCP e preserva o site compilado em outras rotas.

Arquivos reprodutíveis: `deploy/compose-agent.yaml`, `deploy/Caddyfile.design-agents`, `deploy/activate-agent-route.sh`, `deploy/promote-agent-release.sh`, `deploy/install-restricted-stdio.sh`, `deploy/smoke-agent.mjs`.

**Evidências em 14/11/2026:** HTTP MCP 401 sem credencial, 200 autenticado, sete ferramentas listadas, chamadas reais de roteamento e auditoria, origem estrangeira 403, remoto SSH stdio `initialize`/tools-list/tools-call aprovado, `pnpm check` local 12/12 testes e builds antes da última promoção, VPS `healthy`. CI remoto e reconciliação do lockfile devem ser verificados independentemente antes de alegar DoD integral.

**Não há deploy automático GitHub → VPS.** O catálogo visual permanece opcional e secundário; os agentes usam o servidor MCP.
