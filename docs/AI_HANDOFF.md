# AI Handoff — site Rose Faxina

Entrada mais nova no topo.

## 2026-12-25 — Onda 0 pronta (não publicada) + mockups da Onda 1 (aguardando aprovação)

**Branch:** `feat/onda0-base` (local, sem push). A `main` e o site no ar não mudaram.

### Onda 0 — feito
- Projeto Astro 7 + TypeScript; página atual portada 1:1 (`src/`), favicon e `.htaccess` em `public/`.
- Workflow único `.github/workflows/deploy-hostgator.yml`: PR gera o site; push na `main` publica `dist/` por FTPS com certificado verificado. Workflow do Pages e `.nojekyll` removidos.
- `.htaccess`: HTTPS e sem `www` (o site abria em `http://` sem redirecionar), esconde o `.ftp-deploy-sync-state.json`, cabeçalhos de segurança, cache e compressão.
- `scripts/check-remote-htaccess.sh`: para o deploy se o servidor tiver um `.htaccess` que não veio do repositório.

### Verificado
- Original × Astro em Chrome headless (1366×768 e 390×844, animações congeladas): 0 pixels diferentes, mesmo texto, sem erros, menu abre.
- `.htaccess` num Apache 2.4 local, com e sem TLS: redirecionamentos, 403 no estado do deploy, cabeçalhos.
- Trava do deploy contra um FTPS local: arquivo ausente, nosso, alheio, senha errada, certificado inválido.
- `actionlint`, `shellcheck`, e `npm ci && check && build` limpo no Node 24.

### Não verificado (só dá para ver na primeira publicação)
- Login FTPS em `br1070.hostgator.com.br` com a conta `deploy` (o TLS estrito nesse nome foi testado; o login não). O certificado não cobre `ftp.rosefaxina.com`. Se falhar, o site fica como está.
- Se existe `.htaccess` em `public_html` (a trava cobre).
- Depois de publicar: seguir "Conferir depois de publicar" em `DEPLOY-AUTOMATICO.md`.

### Onda 1 — mockups
- `docs/design/onda1/mockup.html` (assets do app ao lado). Parâmetros: `?theme=light|dark`, `?precos=comodos|atuais`, `?page=privacidade`, `?menu=1`, `?shot=1`.
- Identidade v6: Algodão / Noite Rosa, Outfit + Figtree, Rosita, logo. Conferido de 320 a 1366 px, sem rolagem horizontal nem sobreposição no topo.
- Sem "Entrar", calculadora ou chat: entram nas ondas 2–4.
- Textos que citavam o app (não lançado) passaram a citar o WhatsApp. Mantidas do site atual, para o usuário confirmar se quiser: checagem de antecedentes, reagendamento sem custo, pagamento em dinheiro.

### Achados
- **Preço:** o site diz R$ 150 para a limpeza básica; a API cobra R$ 172,50 para o equivalente (leve, 1 sala, 2 quartos, 1 banheiro, 1 cozinha: R$ 150 + 15% de taxa). Resolver antes da calculadora (Onda 2).
- **E-mail de privacidade:** `docs/POLITICA_PRIVACIDADE.md` do app usa `privacidade@rosefaxina.com`; o site usa o Gmail. Não sei se a caixa `privacidade@` existe.
- **Servidor (para o branch `feat/web-auth`):** `POST /pricing/quote` com `cleaningType` inválido responde 500; deveria ser 400.
- `npm audit`: 5 avisos em `svgo`/`css-select`, só no build, sem correção compatível.

### Depende do usuário
Ver o `cockpit ask` aberto: aprovação do design, seção de preços, e-mail de privacidade, publicar a Onda 0.

Notion: skipped (MCP sem autenticação).
