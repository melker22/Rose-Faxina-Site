# Rose Faxina — site novo (plano e briefing da task)

> Criado em 2026-12-25 pela task do app (Claude Code) para uma task separada só do site.
> Repositório: `~/Documentos/Trabalho/Rose-Faxina-Site` (`git@github.com:melker22/Rose-Faxina-Site.git`, branch `main`).
> Site no ar: https://rosefaxina.com (HostGator, cPanel). O `.com.br` não responde.

## Pedido do usuário (resumo fiel)

1. Tirar o formulário de contato que manda e-mail (formsubmit.co). O botão do WhatsApp já serve.
2. Cadastro: em vez de e-mail, manda mensagem no WhatsApp da Rose Faxina, **(64) 99960-1220** (`5564999601220`), com o que foi preenchido.
3. Login normal e login com Google.
4. A Rosita (IA do app, parada porque o app ainda não lançou) no site, **só para quem tem conta** (cadastro normal ou Google).
5. Design atualizado e melhor. O design é essencial para o usuário: **toda tela em modo claro e escuro**, seguindo a identidade do app (v6 "Algodão" claro e "Noite Rosa" escuro, tokens em `~/Documentos/Trabalho/Rose-Faxina-App/docs/DESIGN_CHANGES.md` e `docs/design/v6/design_handoff_rose_faxina_v6/`).
6. Preço calculado como no app: a pessoa informa os cômodos (à mão ou pela Rosita) e o servidor calcula.
7. Fazer em ondas. Frameworks ficam a critério do agente.
8. Janelas de teste (navegador etc.) sempre na tela **EDP-1** (tela do notebook): o usuário usa o resto do computador enquanto trabalhamos.

## Estado atual

- Site estático de uma página: `index.html` (~59 KB, CSS e JS inline, Font Awesome), `favicon.png`.
- Deploy: `.github/workflows/deploy-hostgator.yml`, a cada push na `main` que mude `index.html`/`favicon.png`, com `SamKirkland/FTP-Deploy-Action@v4.4.0`, **`protocol: ftp` (sem criptografia)**, conta `deploy@rosefaxina.com` presa no `public_html`, segredos `FTP_SERVER`/`FTP_USERNAME`/`FTP_PASSWORD` no GitHub.
- `https://rosefaxina.com/.ftp-deploy-sync-state.json` responde 200 (lista pública dos arquivos enviados; não é segredo, mas não deveria estar aberto).
- `.github/workflows/deploy-pages.yml` publica no GitHub Pages, mas o Pages não está ativo (404). Sobra.

## Backend: reaproveitar a API do app (não criar outro servidor)

API Ktor em `https://api.rosefaxina.com/api/v1` (VPS, repo `~/Documentos/Trabalho/Rose-Faxina-App`, módulo `server/`). Hoje é o ambiente rotulado **staging** (`APP_ENV=staging`, CORS `anyHost()` fora de produção).

| Uso no site | Rota | Observação |
|---|---|---|
| Cadastro | `POST /auth/register` `{email,password,name,phone,role:"CLIENTE",cpfCnpj?,acceptTerms,acceptLgpd}` → `{token,refreshToken,user}` | Conta criada no site vale depois no app |
| Login | `POST /auth/login` `{email,password}` | Rate limit de auth já existe |
| Renovar sessão | `POST /auth/refresh` `{refreshToken}` | |
| Login Google | **não existe** — criar `POST /auth/google` `{idToken}` no servidor: validar o ID token do Google Identity Services (assinatura, `aud` = client ID web, `iss`, `exp`, `email_verified`), criar/achar usuário `CLIENTE`, pedir aceite de termos/LGPD no primeiro acesso | Precisa de um OAuth client "Web" no Google Cloud com origem `https://rosefaxina.com`, criado pelo usuário |
| Orçamento | `POST /pricing/quote` (público) `{cleaningType, sala, quarto, banheiro, cozinha, copa, areaServico, varanda, edicula, lavabo, ...}` → `{subtotalCents, platformFeeCents, totalCents, estimatedMinutes, breakdown}` | Ler o modelo completo em `server/.../domain/ServerModels.kt` |
| Rosita | `POST /rosita/turn` (JWT, só `CLIENTE`) `{messages, draft}` → `{assistantMessage, draft, quote?, readyToConfirm, ...}` | Usa xAI (Grok) no servidor, chave já configurada. Voz (`/rosita/stt`, voice hub) fica fora do site por enquanto |

Mudanças no servidor (Google, CORS de produção com `https://rosefaxina.com`, limite de uso da Rosita por usuário para controlar custo) vão num **worktree separado** do repo do app, branch nova a partir do `master` (ex.: `feat/web-auth`), com testes (`:server:test`). **Não fazer deploy na VPS sem perguntar ao usuário**: a VPS roda o master `48341ad` e outra task trabalha em `feat/asaas-payments`.

## Ondas

| Onda | Entrega | Depende de |
|---|---|---|
| 0 — Base segura | Projeto **Astro** (estático, rápido, bom para SEO) com TypeScript; ilhas interativas (Preact ou React) só onde precisa. Build no GitHub Actions e deploy de `dist/` por **FTPS** (`protocol: ftps`). `.htaccess` negando `.ftp-deploy-sync-state.json` e com cabeçalhos de segurança/cache. Remover o workflow do Pages. Conteúdo atual portado 1:1 para nada quebrar no ar | Nada |
| 1 — Design novo | Mockups claro + escuro (identidade v6) para aprovação do usuário **antes** de implementar; depois implementar responsivo (celular primeiro), alternância de tema (+ `prefers-color-scheme`), SEO (meta, Open Graph, schema `LocalBusiness`), página de privacidade/LGPD. Tirar o formulário de e-mail | Aprovação dos mockups |
| 2 — Orçamento | Calculadora com `POST /pricing/quote`, igual ao assistente do app (tipos e cômodos reais, sem preço inventado). Resultado → "Agendar pelo WhatsApp" com o resumo já escrito | Onda 1 |
| 3 — Contas | Cadastro e login pela API + Google. Depois do cadastro, abrir o WhatsApp da Rose com os dados preenchidos. Sessão (token em memória + refresh), área "Minha conta" | Decisões 1 e 2 abaixo; OAuth client do Google |
| 4 — Rosita | Chat de texto para quem tem conta, com rascunho → orçamento → WhatsApp. Limite de uso no servidor | Onda 3 |
| 5 — QA e lançamento | Testes (Playwright), Lighthouse, conferência no celular, deploy final | Todas |

## Decisões a pedir ao usuário (via `cockpit ask`, na onda certa)

1. **WhatsApp do cadastro:** link `wa.me` com a mensagem pronta (a pessoa só toca em Enviar; grátis, já funciona) **ou** envio automático pela API oficial do WhatsApp Business (Meta: verificação da empresa, modelos aprovados, custo por conversa). Recomendado: `wa.me`.
2. **Onde ficam as contas do site:** no banco do servidor atual (hoje rotulado staging, com dados de teste) — então o servidor precisa ser tratado como produção para login/Rosita/orçamento — ou esperar um ambiente de produção.
3. **Google:** o usuário cria o OAuth client Web no Google Cloud Console (o agente guia passo a passo e guarda o client ID; o secret não é necessário para o fluxo de ID token).

## Método (igual ao do app)

- Ler o kit `~/Documentos/Trabalho/agent-ops-kit/PLAYBOOK.md` e seguir: branch por onda, commits em inglês com prefixo, PR no GitHub, nunca `git push` na `main` sem o usuário pedir (push na `main` publica o site).
- Manter um `docs/AI_HANDOFF.md` neste repo (entrada no topo a cada sessão).
- Segredos só pelo Bitwarden (`~/Documentos/Trabalho/agent-ops-kit/scripts/secrets.sh`); nunca no chat ou no git.
- Perguntas ao usuário pelo `cockpit ask`, com resumo e opções. Ele acompanha pelo celular: mensagens curtas.
- Notion: o MCP do Notion precisa ser autenticado pelo usuário (`/mcp`); até lá, registrar "Notion: skipped".
