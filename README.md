# Damas Evolution — site

Site de divulgação do **Damas Evolution**, um jogo de damas brasileiras para celular e Windows, feito em Flutter por [Leankar.dev](https://leankar.dev). Este repositório tem só o site. O app vive em outro projeto.

O site é estático, sem cookies, sem analytics e sem scripts de terceiros, e por isso não tem banner de consentimento. Está em cinco idiomas: português (pt-BR), inglês, espanhol, francês e italiano.

Páginas (em cada idioma): início, regras (`/rules/`, com diagramas) e política de privacidade (`/privacy/`). Tema claro e escuro, com botão no cabeçalho.

## Stack

- [Astro](https://astro.build) (saída 100% estática) com TypeScript estrito
- CSS puro com custom properties, sem framework de UI
- Fontes self-hosted: Fraunces (títulos) e Figtree (texto)
- ESLint e Prettier

## Como rodar

Requer Node LTS (22.12 ou mais novo) e `npm`.

```bash
npm install
npm run dev
```

O site abre em http://localhost:4321.

| Comando                    | O que faz                                                                                                                                                                           |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`              | Servidor de desenvolvimento                                                                                                                                                         |
| `npm run build`            | Gera o site estático em `dist/`                                                                                                                                                     |
| `npm run preview`          | Serve o `dist/` localmente                                                                                                                                                          |
| `npm run check`            | Verifica tipos (`astro check`)                                                                                                                                                      |
| `npm run lint`             | ESLint e checagem de formatação do Prettier                                                                                                                                         |
| `npm run format`           | Formata o projeto com o Prettier                                                                                                                                                    |
| `npm run check:images`     | Falha se alguma imagem do `dist/` passar de 200 KB (após o build)                                                                                                                   |
| `npm run check:contrast`   | Falha se algum par de cor dos tons ficar abaixo do mínimo AA (texto 4,5; borda e foco 3)                                                                                            |
| `npm run audit`            | Faz o build e audita o `dist/` (estrutura, links, hreflang, frases proibidas, paleta, rolagem horizontal, alvos de toque, peso, CLS e LCP). `--skip-build` e `--no-browser` existem |
| `npm run audit:visual`     | Captura 48 telas (6 larguras, 2 temas, home e regras, pt e en) e compara com a baseline em `audit-output/baseline`. `-- --update` regrava a baseline                                |
| `npm run audit:lighthouse` | Lighthouse mobile e desktop no `dist/` local, ou na URL passada como argumento (rode no site publicado depois do deploy)                                                            |
| `npm run audit:live`       | Confere o site publicado: robots, sitemap, canonical, hreflang, imagens sociais, manifest, verificação do Search Console e 404. URL base como argumento opcional                    |

Antes de publicar, rode `npm run build`, `npm run check` e `npm run lint`. Os três têm de terminar sem erros nem avisos.

## Variáveis de ambiente

Copie `.env.example` e ajuste, ou defina no ambiente de build.

| Variável    | Uso                                                                | Padrão                  |
| ----------- | ------------------------------------------------------------------ | ----------------------- |
| `SITE_URL`  | URL pública do site (canonical, `hreflang`, sitemap e robots)      | `http://localhost:4321` |
| `SITE_BASE` | Prefixo de caminho, quando o site não fica na raiz (ex.: `/repo/`) | `/`                     |

Sem `SITE_URL`, canonical, `hreflang` e sitemap saem com `localhost` e os buscadores indexariam endereços errados. Defina sempre no deploy.

## Links das lojas

Ficam em `src/config/site.ts`, e só ali:

```ts
googlePlayUrl: 'https://play.google.com/store/apps/details?id=dev.leankar.damas_evolution',
windowsStoreUrl: null,
```

Com `null`, o botão do Google Play aparece como "Em breve", desabilitado (`aria-disabled`, sem `href`). Já o Windows, sem link, não vira botão: aparece só a linha "Versão para Windows em breve." (`download.windowsSoon`). Trocar `null` pela URL transforma o item em botão-link, em todas as páginas e idiomas, e passa a incluir a plataforma e o `offers` no JSON-LD da home. Cada loja é independente.

## Paridade com o app

O site descreve o app e precisa bater com ele. A cada versão nova do app, confira, nesta ordem:

1. **Versão:** `appVersion` em `src/config/site.ts`. Procure no `src/i18n/` se algum texto cita a versão ou um número que a nova versão mudou.
2. **Notas de lançamento:** o site não as publica (a página `/news` do plano não foi feita). Leia `docs/google_play/producao/notas_lancamento.md` e veja se algo novo contradiz um texto da home (`facts`, `inside`, `howTo`) ou das regras.
3. **Política de privacidade:** o autor corrige no arquivo do app, publica no repositório `damas_evolution_privacy_policy` (a página da ficha da Play, que não muda de URL) e, aqui, roda `npm run privacy:sync`. Confira o `git diff` de `src/i18n/privacy/` e de `privacyUpdatedIso`. Depois confira se o que o site diz fora da política (`meta.homeDescription`, `facts`, `privacySection`, `stats.note`) ainda bate com ela, em especial sobre anúncios e dados.
4. **Regras:** houve mudança no motor (`draw_rules.dart`, `game_engine_impl.dart`)? Atualize `rules` nos cinco dicionários e as cenas em `src/config/scenes.ts`.
5. **Capturas e loops:** a interface mudou? Recapture o que mudou (`npm run assets:import`, `npm run assets:loops`) e rode `npm run audit:visual` para ver o efeito nas páginas.
6. **Links das lojas:** `googlePlayUrl` e `windowsStoreUrl` em `src/config/site.ts`. Um link novo mexe no JSON-LD e nos botões, e o Windows pede uma política atualizada (veja `docs/PENDING.md`, item 21).
7. **Frases proibidas:** `npm run audit` falha se o site voltar a dizer "sem anúncios", "nada sai do seu aparelho" e afins (lista em `scripts/audit-rules.mjs`). Se o app mudar o que faz, atualize a lista e os textos juntos.
8. **Texto novo:** passa por revisão de falante nativo em pt e en antes de publicar, e a política por quem entenda LGPD e GDPR (decisão D9).

Os loops são recortes das gravações reais de `docs/midia/gravacoes/` e aparecem na home (hero e "O jogo por dentro") pelo componente `LoopFrame`. O trecho de cada um (início e duração) fica em `loopSources`, em `scripts/paths.mjs`. Nenhum loop mostra o tabuleiro 3D em movimento (bug do app, Item 42).

## Publicar

O build não depende de servidor: o resultado é a pasta `dist/`.

### Cloudflare Pages

1. Crie um projeto conectado ao repositório.
2. Comando de build: `npm run build`. Pasta de saída: `dist`.
3. Variáveis de ambiente: `NODE_VERSION=22` e `SITE_URL=https://seu-dominio`. Não defina `SITE_BASE` (o site fica na raiz).
4. Depois de publicar, aponte o domínio próprio e confirme que `SITE_URL` é o domínio final.

### GitHub Pages

O workflow `.github/workflows/deploy.yml` faz check, lint, build e publicação. Ele **não roda sozinho**: só dispara manualmente (aba Actions, "Run workflow").

1. Em Settings > Pages, escolha **GitHub Actions** como fonte.
2. Em Settings > Secrets and variables > Actions > Variables, crie:
   - `SITE_URL`: `https://<usuario>.github.io` (ou o domínio próprio).
   - `SITE_BASE`: `/<repositorio>/` quando o site fica em `https://<usuario>.github.io/<repositorio>/`. Com domínio próprio na raiz, deixe sem valor.
3. Rode o workflow.

Antes de publicar, o workflow roda `check`, `lint`, `build`, `check:images`, `check:contrast` e a parte estática do `audit` (com `SITE_URL` e `SITE_BASE` de produção). Se qualquer um falhar, nada vai ao ar.

Depois que o deploy terminar (o GitHub Pages serve com cache de 10 minutos, então espere um pouco):

```bash
npm run audit:live
npm run audit:lighthouse -- https://leankar-dev.github.io/damas_evolution_site/pt/
```

`audit:live` confere no ar: `robots.txt`, `sitemap-index.xml`, o status 200 de cada página do sitemap, o canonical igual à própria URL, o `hreflang` recíproco, as imagens `og:image`, o manifest, o arquivo de verificação do Search Console e o 404. Aceita a URL base como argumento (padrão: o deploy atual). O Lighthouse mede o site publicado, que é o que vale (as notas locais não têm a rede real).

O crawler só lê `/robots.txt` na raiz do host, e no GitHub Pages de projeto a raiz é de outro repositório. Por isso o sitemap precisa ser enviado no Search Console (`sitemap-index.xml`, a verificação já está feita). Com domínio próprio, isso deixa de ser necessário.

Para publicar automaticamente a cada push na `main`, acrescente `push: { branches: [main] }` em `on:` do workflow.

Para conferir localmente um build com prefixo:

```bash
SITE_URL=https://usuario.github.io SITE_BASE=/repositorio/ npm run build
```

No Git Bash do Windows, prefixe com `MSYS_NO_PATHCONV=1`, senão `/repositorio/` vira um caminho de disco.

## Tema claro e escuro

Por padrão o site segue o tema do sistema. O botão no cabeçalho alterna e guarda a escolha no `localStorage` do navegador (com `try/catch`, então funciona mesmo com o armazenamento bloqueado). Um script curto no `<head>` aplica o tema antes da primeira pintura, sem flash. A chave e as cores ficam em `src/config/theme.ts`.

## Estrutura

```
public/            favicon, ícones, imagem Open Graph e áudio
scripts/           geração de imagens, ícones, imagem OG e áudio
src/
  assets/          fontes, logo, peças e capturas
  components/      um componente por bloco de interface
  config/          site.ts (nome, e-mail, links), scenes.ts (tabuleiros), theme.ts
  i18n/            dicionários pt, en, es, fr, it e helpers
  i18n/privacy/    política de privacidade em cada idioma
  layouts/         BaseLayout e LegalLayout
  pages/           index (escolha de idioma), [lang]/ e 404
  styles/          tokens, reset, tipografia, utilitários e fontes
  utils/           dados estruturados (JSON-LD)
.github/workflows/ deploy manual para o GitHub Pages
```

## Idiomas

As rotas são `/pt`, `/en`, `/es`, `/fr` e `/it`. A raiz `/` só oferece a escolha de idioma, sem redirecionar. Para criar uma chave de texto, inclua-a em `src/i18n/pt.ts` e nos outros quatro dicionários. O `npm run check` falha se faltar alguma.

O texto da política de privacidade em `src/i18n/privacy/<idioma>.ts` é gerado. Depois de publicar a mudança no `index.md` do repositório `damas_evolution_privacy_policy` (os 5 idiomas ficam nesse arquivo), rode `npm run privacy:sync`: o script baixa o texto, regenera os 5 arquivos e atualiza `privacyUpdatedIso` em `src/i18n/privacy/index.ts`. O que é só do site (introdução, parágrafo do resumo, seção "Site" e seção "Links externos") fica em `src/i18n/privacy/site-additions.json` e não é sobrescrito. O e-mail e o endereço do desenvolvedor entram como `{email}` e `{developerUrl}`. Para testar com um arquivo local, passe o caminho: `npm run privacy:sync -- caminho/index.md`. Se o `index.md` ganhar ou perder uma seção, o script para com erro e pede para ajustar `scripts/sync-privacy.mjs` e o JSON. Depois, confira o `git diff`, rode `check`, `lint` e `build` e publique o site (deploy manual).

## Regras: diagramas

Cada diagrama de `/rules/` é um tabuleiro reduzido (`MiniBoard`) alimentado por `ruleScenes` em `src/config/scenes.ts`: peças, casas marcadas (destino, selecionada, proibida) e setas de captura. A descrição lida por leitor de tela fica em `rules.<seção>.scene` nos dicionários. Ao mudar uma posição, atualize a descrição nos cinco idiomas.
