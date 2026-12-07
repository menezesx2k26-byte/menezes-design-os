# Menezes Design OS — Agent Tools

**Ferramentas reais para Codex, Antigravity e outros agentes, não um showroom de repositórios.**

## MCP operacional

- Endpoint protegido: **https://design.menezesdev.tech/mcp** (MCP Streamable HTTP, bearer obrigatório).
- Descoberta pública sem segredos: **https://design.menezesdev.tech/agent.json**.
- Alternativa verificada: **MCP stdio por SSH de comando forçado**, sem token HTTP no cliente.
- VPS existente Hostinger `2135319`; container `design-os-agent-mcp`, isolado do catálogo.
- As sete ferramentas são `design_route`, `design_tokens`, `design_catalog`, `design_component`, `design_quality_audit`, `design_quality_criteria` e `design_plan`.
- Cada operação usa dados reais dos arquivos de tokens, componentes e fontes do monorepo, empacotados no release.
- As referências UI/UX Pro Max, React Bits, 21st.dev, shadcn, GetDesign.md, Emil Kowalski, Impeccable e Taste Skill **não foram instaladas em massa**. São fontes roteadas sob demanda, sujeitas a compatibilidade/licenças.

Leia **[docs/AGENT_MCP.md](docs/AGENT_MCP.md)** para conectar agentes e operar o serviço.

## Instalação local para agentes

Em um clone autorizado deste repositório privado, use Node.js 24 e Corepack. Na raiz do clone, instale as dependências do lockfile e gere o MCP local:

```sh
corepack pnpm run setup:mcp
```

Registre o servidor stdio no Codex. Substitua `CAMINHO_ABSOLUTO_DO_CLONE` pelo caminho local e mantenha as aspas se houver espaços.

```sh
codex mcp add menezes-design-os-local -- node "CAMINHO_ABSOLUTO_DO_CLONE/apps/agent-mcp/dist/stdio.cjs"
codex mcp list
```

O Codex inicia o processo pelo stdio. Para outro cliente compatível, use `node` como comando e o caminho absoluto do `stdio.cjs` como argumento. O acesso ao clone autoriza essa execução local. O modo stdio usa os dados do checkout, dispensa token HTTP e não abre uma porta de rede. Após atualizar o clone, execute `setup:mcp` de novo e reinicie a sessão do agente. Para usar o serviço hospedado, siga a configuração autenticada em [docs/AGENT_MCP.md](docs/AGENT_MCP.md).

Consulte [AGENTS.md](AGENTS.md) para o fluxo de trabalho com as ferramentas.

## Responsabilidades

`ops-codex-os/skills/frontend-director` mantém a autoridade global de orquestração. O Design OS é a fonte subordinada de ferramentas e componentes próprios. O serviço é **read-only**: não executa comandos arbitrários, não altera repositórios nem implanta projetos de terceiros. Os agentes fazem a implementação nos seus próprios ambientes usando as informações obtidas.

## Workspaces

- `apps/agent-mcp`: transportes HTTP autenticado e stdio restrito;
- `packages/tokens`, `packages/ui`, `packages/motion`, `packages/blocks`: fontes originais;
- `apps/catalog`: página demonstrativa secundária disponível em `https://design.menezesdev.tech`;
- `apps/storybook`: documentação de desenvolvimento privada;
- `scripts/generate-agent-manifest.mjs`: snapshot fonte-derivado das ferramentas;
- `registry/`: manifestos privados de código próprio.

## Validação

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm check
pnpm design:route --need strategy
```

Releases da VPS ficam em `/opt/menezes-design-os/agent/releases/`, com `current` reversível e `deploy/promote-agent-release.sh`. O catálogo tem deploy independente. **Não existe atualização automática GitHub→VPS.**

Para o estado verificável, consulte `docs/context/STATE.md` e `docs/AGENT_MCP.md`. O repositório GitHub e o Storybook são privados. Nenhum token ou chave SSH privada deve ser commitado.
