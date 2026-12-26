# Deploy automático: GitHub → HostGator (FTPS)

Workflow: `.github/workflows/deploy-hostgator.yml`.

| Evento | O que acontece |
|---|---|
| Pull request para `main` | Confere os tipos e gera o site. Não publica. |
| Push na `main` | O mesmo, e envia `dist/` para `public_html`. Mudanças só em `docs/` ou `*.md` não disparam. |
| **Run workflow** (aba Actions) | Publica somente se a branch escolhida for a `main`. |

## Secrets do repositório

Em **Settings → Secrets and variables → Actions**:

| Nome | Valor |
|---|---|
| `FTP_USERNAME` | `deploy@rosefaxina.com` |
| `FTP_PASSWORD` | Senha da conta FTP (nunca no código) |

O antigo `FTP_SERVER` não é mais usado. O servidor está no workflow (`br1070.hostgator.com.br`) porque o certificado TLS vale para `*.hostgator.com.br`, e não para `ftp.rosefaxina.com`. Se a HostGator mudar a conta de servidor, atualize `FTP_HOST`.

## `.htaccess`

O arquivo do site é `public/.htaccess`: força HTTPS e o domínio sem `www`, esconde a lista de arquivos do deploy e define cabeçalhos de segurança e cache. **Cada deploy sobrescreve o do servidor**, então não edite pelo cPanel.

Antes de enviar, `scripts/check-remote-htaccess.sh` lê o `.htaccess` do servidor. Se houver ali uma regra de fora do repositório (o cPanel escreve algumas, por exemplo ao trocar a versão do PHP), o deploy para sem mudar nada. Nesse caso, baixe o arquivo no Gerenciador de Arquivos (ative "Mostrar arquivos ocultos") e copie as regras, sem mudar, para depois da linha `# END rosefaxina-site` em `public/.htaccess`. Comentários não contam. Os casos estão em `scripts/check-remote-htaccess.test.sh`.

Em 2026-12-25 o arquivo do servidor tinha só comentários do cPanel.

## Conferir depois de publicar

1. Job verde em **Actions**.
2. <https://rosefaxina.com> abre; `http://` e `www.` redirecionam para ele.
3. <https://rosefaxina.com/.ftp-deploy-sync-state.json> responde 403.

## Voltar atrás

Reverta o commit na `main` e envie (`git revert <sha>`): o workflow publica a versão anterior.
