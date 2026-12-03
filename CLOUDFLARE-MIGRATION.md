# Migração Cloudflare — ambiente de teste

Branch: `migration/cloudflare`. A branch `main` e o domínio atual devem permanecer intactos.

## Configuração inicial

- Worker: `bolanet-site-preview`.
- TanStack Start com o plugin oficial da Cloudflare para Vite.
- Mantidos o servidor SSR personalizado, middleware e componentes do site.
- Nenhuma rota ou domínio de produção configurado.

## Validação antes de publicar

1. Use Node.js 22 atualizado e Bun 1.4.4.
2. Execute `bun install --no-frozen-lockfile` para reconciliar o lockfile existente com as novas dependências.
3. Execute `bun run build` e `bun run deploy:check` (dry-run, sem publicação).
4. Revise e registre o `bun.lock` atualizado na branch antes de tornar a instalação congelada obrigatória.
5. O workflow Cloudflare migration check testa somente esta branch, sem credenciais de publicação.

## Cloudflare Workers Builds

Crie um Worker separado, sem domínio personalizado. Conecte apenas este repositório, selecionando a branch de migração para este Worker isolado.
Após validar o lockfile, use `bun run build` como build e `bunx wrangler deploy` como deploy.
Não conecte a branch main nem altere DNS durante esta etapa.

## Checklist de aceite

- Home carrega e hidrata; sem erro 500.
- Imagens, fontes, navegação e versão mobile funcionam.
- Formulários e links de atendimento redirecionam corretamente.
- Área do cliente, indicações e demais links externos conferidos.
- Sem segredos no código; sem chamadas a dados reais em testes.
- Comparação com o site público e plano de reversão aprovados antes de mudar DNS.

Referência: https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/
