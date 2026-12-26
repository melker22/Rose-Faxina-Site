# AI Handoff — site Rose Faxina

Entrada mais nova no topo.

## 2026-12-26 (2) — Animações e toque no celular (publicado)

**`main`:** `c170fe0` (PR #2, autorizado pelo usuário), pedido dele depois de ver o site no Android. Conferido no ar: arquivos iguais ao build, animações e temas sem erro. **Branch atual:** `feat/onda2-orcamento`. Falta o usuário confirmar no Android.

- Caixa azul ao tocar: era o `-webkit-tap-highlight-color` padrão do navegador. Desligado; botões, cards e links têm estado pressionado próprio.
- Rosita acenando: a mesma animação do app (`shared/.../files/rosita_hello.webp`, 7,6 MB), quadros 45–118 (o trecho que fecha o ciclo sem salto), 24 qps, AVIF de 462 KB. Carrega depois da página; a imagem parada é o primeiro quadro e fica se o navegador não abrir AVIF, com movimento reduzido ou economia de dados.
- Refazer o AVIF: extrair os quadros com `magick -coalesce` e `avifenc -s 5 --fps 24 -q 50 --qalpha 60 -y 420`.
- Movimentos do app v6 (`rise`, `pop`, `wiggle`): blocos sobem ao entrar na tela, menu desliza e vira X, tema abre em círculo a partir do botão. `src/scripts/motion.ts` e `site.css`. Tudo desligado com "reduzir movimento"; sem JavaScript nada some.
- `.htaccess`: tipo `image/avif`.
- Verificado em Chrome headless (toque emulado, claro/escuro, 320–1366): sem erro de console, axe limpo. Não testado em aparelho de verdade nem no Safari.

Notion: skipped (MCP sem autenticação).

## 2026-12-26 — Ondas 0 e 1 publicadas em rosefaxina.com

**`main`:** `f194e11` (PR #1, autorizado pelo usuário). **Branch atual:** `feat/onda2-orcamento`, só com esta nota.

- O login FTPS da conta `deploy` em `br1070.hostgator.com.br` funciona; a trava do `.htaccess` passou e o site subiu.
- Conferido no ar: os 18 arquivos públicos iguais ao build da `main`; `http://` e `www` redirecionam; `/.ftp-deploy-sync-state.json` e `/.htaccess` 403; página inexistente 404; CSP e HSTS (30 dias) presentes; início e privacidade em claro e escuro, 390 e 1366 px, sem erro de console.
- Última revisão do CodeRabbit, corrigida antes de publicar: o teste da trava saía com sucesso mesmo com casos falhando; o tema salvo em outra aba era ignorado.
- Não testado: celular de verdade e Safari.

**Decisão do usuário:** a calculadora mostra o preço do app (R$ 172,50 no caso de referência, já com a taxa de 15%).

### Próximo
Onda 2: calculadora com `POST /pricing/quote`. A CSP precisa liberar `connect-src https://api.rosefaxina.com`, e o CORS da API precisa aceitar `https://rosefaxina.com` (conferir antes).

Notion: skipped (MCP sem autenticação).

## 2026-12-25 (2) — Onda 1 implementada (não publicada) + servidor conferido

**Branch:** `feat/onda1-design`, em cima de `feat/onda0-base` (locais, sem push). O usuário decidiu não publicar ainda.

### Decisões do usuário
Mockups aprovados; serviços na versão A (5 tipos do app, sem preço fixo); privacidade com `rose.faxina.contato@gmail.com`.

### Onda 1 — feito
- Início, `/privacidade/` e 404, claro e escuro. O tema segue o aparelho até a pessoa escolher; a escolha fica no navegador.
- Formulário de e-mail (formsubmit.co), Font Awesome e Google Fonts removidos. Tudo sai do próprio domínio, com CSP sem código inline.
- WhatsApp com mensagem pronta por tipo de faxina. SEO: descrição, Open Graph (`public/og.png`), `LocalBusiness`, sitemap, robots.
- Diferenças do mockup: rosa do botão e verde do WhatsApp um pouco mais escuros (contraste), cabeçalho fixo ao rolar.

### Verificado
Build servido por Apache local com o `.htaccess` real, Chrome headless: 3 páginas × 2 temas × 320/390/768/1366 px, sem erro de console ou CSP, sem rolagem lateral, imagens na proporção certa; axe sem violações (390 e 1366); tema, menu e âncoras funcionando. Não testado em celular de verdade nem no Safari.

### Servidor HostGator (só leitura)
- SSH: usuário `rosefa47`, chave em `~/.ssh/rosefaxina_hostgator` (com senha; no Bitwarden). O terminal está desativado na conta; **SFTP funciona**.
- `public_html` tem `index.html`, `favicon.png`, o estado do deploy, `cgi-bin`, `.well-known` e um `.htaccess` só com comentários do cPanel.
- A trava do deploy agora só para se houver uma regra (não comentário) que se perderia. Testada com o arquivo real.
- Decisão: publicar com a conta FTP `deploy` por FTPS. Ela só vê o `public_html`; a chave SSH abre a conta inteira, então não vai para o GitHub.
- Ainda não verificado: o login FTPS da conta `deploy` (a senha só existe no GitHub). Ele acontece na trava, antes de qualquer envio.

### Próximo
Publicar quando o usuário pedir. Antes da Onda 2, decidir o preço (ver "Achados" abaixo).

Notion: skipped (MCP sem autenticação).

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
