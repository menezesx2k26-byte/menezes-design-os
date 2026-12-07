# Menezes Design OS

- Comece pelo [README.md](README.md) para montar o MCP local. Use [docs/AGENT_MCP.md](docs/AGENT_MCP.md) para uma conexão hospedada autorizada e [docs/AGENTS.md](docs/AGENTS.md) para a seleção de fontes.
- Use o Design OS como fonte privada de consulta. O Frontend Director do Ops Codex OS coordena o trabalho. A implementação e os critérios de aceitação pertencem ao repositório do produto.
- Comece com `design_route` quando houver uma necessidade de design concreta. Consulte `design_catalog`, `design_tokens` e `design_component` conforme a necessidade. Use `design_plan` para planejar e `design_quality_criteria` e `design_quality_audit` para verificar os gates. Campos desconhecidos ou reprovados continuam bloqueando a aprovação.
- Trate links externos como referências. Confira licença, revisão e compatibilidade antes de reutilizar código. Preserve identidade, conteúdo, comportamento e as exigências de comparação em navegador do produto.
- Rode `corepack pnpm test` para verificar scripts e `corepack pnpm check` para a validação completa. Confira o SHA e distinga testes locais do estado do MCP hospedado. Mantenha credenciais fora dos logs e do Git. Preserve `PRODUCTION_NO_GO` enquanto os gates de produção estiverem pendentes.
