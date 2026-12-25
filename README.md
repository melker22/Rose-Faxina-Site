# Rose Faxina — site

Site da **Rose Faxina**, faxina e limpeza doméstica em Mineiros (GO): <https://rosefaxina.com>

Feito com [Astro](https://astro.build) (saída estática) e TypeScript.

## Rodar

Precisa do Node 22.23.4 ou mais novo.

```bash
npm ci
npm run dev       # http://localhost:4321
npm run check     # tipos
npm run build     # gera dist/
npm run preview   # serve dist/
```

## Estrutura

| Caminho | O que é |
|---|---|
| `src/pages/index.astro` | A página |
| `src/layouts/Base.astro` | `<head>` e fontes |
| `src/styles/site.css` | Estilos |
| `public/` | Copiado como está: `favicon.png`, `.htaccess` |
| `scripts/check-remote-htaccess.sh` | Trava do deploy (ver abaixo) |
| `docs/` | Plano (`PLANO_SITE.md`) e diário (`AI_HANDOFF.md`) |

## Publicação

Push na `main` publica o site. Detalhes em [DEPLOY-AUTOMATICO.md](DEPLOY-AUTOMATICO.md).

## Contato do negócio

- WhatsApp: [(64) 99960-1220](https://wa.me/5564999601220)
- E-mail: rose.faxina.contato@gmail.com
- Instagram: [@rosefaxina.servicos](https://www.instagram.com/rosefaxina.servicos/)
- Mineiros, GO — segunda a sábado, 7h às 20h
