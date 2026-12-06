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

O site descreve o app e precisa bater com ele. A cada versão nova do app, confira:

1. `appVersion` em `src/config/site.ts`.
2. Anúncios e dados: o que o site diz (`meta.homeDescription`, `facts`, `privacySection`, `stats.note`) bate com a política de privacidade do app? A política do app fica em `damas_arena_mobile/docs/privacy_policy/index.md`; a do site (`src/i18n/privacy/`) é a mesma, mais a seção "Site".
3. Regras: houve mudança no motor (`draw_rules.dart`, `game_engine_impl.dart`)? Atualize `rules` nos cinco dicionários.
4. Capturas: a interface mudou? Recapture o que mudou.
5. Links das lojas.
6. Texto proibido: `grep` no `dist/` por afirmações que o app não cumpre (por exemplo "sem anúncios", "nada sai do seu aparelho", "sem rastreamento").

## Sistema de design

Direção visual: **"Sala escura, mesa clara"**. O produto (hero, jogo, estatísticas) fica em noite azul-marinho com cores vivas; as páginas de leitura ficam em fundo claro e frio. A cor vem do jogo: vermelhas contra azuis, dama dourada, noite azul-marinho.

- `src/styles/tokens.css`: paleta crua (`--night`, `--red`, `--blue`, `--gold`, `--teal`, `--paper`, ...), escalas de tipo e espaço, e os tokens semânticos da zona de leitura (`--color-bg`, `--color-text`, `--color-link`, `--color-line`, `--color-accent`, `--color-button-bg`, ...). O tema claro/escuro do usuário só troca esses tokens.
- `src/styles/zones.css`: um tom por classe (`tone-product`, `tone-gold`, `tone-red`, `tone-blue`, `tone-teal`). Cada tom redefine os mesmos tokens semânticos; componentes usam só os semânticos, nunca a cor crua. Os tons vermelho, azul e verde-petróleo "acendem" (da noite para a própria cor) quando entram na tela, em CSS puro (`animation-timeline: view()`), e ficam na cor final sem suporte ou com `prefers-reduced-motion`.
- Papel de cada cor: noite é o jogo; vermelho e azul são os dois lados; ouro é a ação e a dama; verde-petróleo é privacidade; claro é leitura. Ouro só vira texto sobre a noite, o verde-petróleo ou a faixa dourada (sobre vermelho e azul só serve de contorno).
- Componentes base: `Section` (tom e densidade), `Button` (`primary`, `secondary`, `ghost`, desabilitado) e `Figure` (legenda). A vitrine em `/pt/_assets/` mostra a paleta, a tabela de contraste, os tons e os botões.
- O marrom do tabuleiro dos diagramas (`--board-light`, `--board-dark`) é a única madeira que sobra, dentro do produto.
- Contraste: `npm run check:contrast` calcula, para cada tom, texto, texto secundário, link, destaque, borda de controle, foco e botão. Rode depois de mexer em qualquer cor.

## Trocar as capturas de tela

As capturas ficam em `src/assets/screens/<idioma>/<nome>.jpg`, em 1080×1920, sem recorte (as capturas da ficha da Play já vêm sem barra do sistema). Se faltar um idioma, o site usa a captura em português e acrescenta ao `alt` o aviso `a11y.screenInPortuguese`.

1. Copie a captura nova para `docs/midia/telas/` (PNG, 1080×1920).
2. Se o nome do arquivo for novo, acrescente a linha em `screenSources` (`scripts/paths.mjs`) e a descrição em `screens` nos cinco dicionários (a chave é o nome em camelCase, ex.: `stats-history` vira `statsHistory`).
3. Rode `npm run assets:import`.

Capturas em outro idioma entram direto em `src/assets/screens/<idioma>/<nome>.jpg` (hoje existe só `pt`).

A página `/pt/_assets/` (com `noindex`, fora do sitemap) mostra todos os assets.

## Scripts de mídia

Os originais ficam em `docs/midia/` (local, fora do git, copiados de `damas_arena_mobile\docs\google_play\`). Os scripts em `scripts/` geram tudo o que o site usa, e os resultados são versionados. Um clone novo não regenera nada, porque `docs/` não vai para o git.

| Comando                 | O que faz                                                                                                  |
| ----------------------- | ---------------------------------------------------------------------------------------------------------- |
| `npm run assets:import` | Copia logo (`icon_512.png`) e peças e converte as capturas de `docs/midia/telas/` para `src/assets/`       |
| `npm run assets:loops`  | Gera os loops de vídeo (WebM, MP4 e poster, sem áudio, abaixo de 1,5 MB) em `src/assets/loops/`            |
| `npm run assets:icons`  | Gera favicon PNG, apple-touch-icon e ícones do manifest a partir de `public/favicon.svg`                   |
| `npm run assets:og`     | Gera `public/og-image-<idioma>.jpg` (1200×630) a partir dos gráficos de recursos de `docs/midia/graficos/` |
| `npm run assets:audio`  | Comprime o som de captura para `public/audio/piece-capture.mp3` (abaixo de 30 KB)                          |
| `npm run assets`        | Roda todos os anteriores                                                                                   |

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
