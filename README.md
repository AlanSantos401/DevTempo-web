# DevTempo Web 🌤️

Versão web do aplicativo **DevTempo Pro**, com o mesmo visual, dados e funcionalidades — adaptada para celular, tablet e computador.

Os dados vêm da [Open-Meteo](https://open-meteo.com/) (clima atual, previsão por hora, até 15 dias, índice UV, qualidade do ar e busca de cidades). Não precisa de chave de API nem de arquivo `.env`.

**Última atualização:** 30 de dezembro de 2026

---

## Rodando

```bash
cd DevTempo-web
npm install
npm run dev
```

Acesse a URL mostrada pelo Vite (normalmente `http://localhost:5173`).

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com hot reload |
| `npm run build` | Build de produção em `dist/` |
| `npm run preview` | Pré-visualiza o build de produção |
| `npm run typecheck` | Checagem de tipos com TypeScript (`tsc -b`) |
| `npm run lint` | Lint com ESLint |

## Funcionalidades

- Clima atual com temperatura, condição, sensação térmica e ilustração de sol/nuvem/lua.
- Barra com umidade, vento, nascer e pôr do sol.
- Previsão hora a hora com destaque em “Agora” e faixa arrastável no toque.
- Previsão de 5 dias na home e até **15 dias** na tela completa (`/details`).
- Índice UV com medidor em arco (SVG) e recomendação de proteção.
- Qualidade do ar (AQI europeu, AQI americano, PM2.5 e PM10).
- Dica do dia dinâmica conforme UV, chuva e temperatura.
- Busca de cidades em tela própria (`/search`) com geocodificação, sugestões e cidades recentes.
- “Usar minha localização” via GPS do navegador.
- Cidade selecionada e cidades recentes salvas em `localStorage` (`devtempo:selected-city`, `devtempo:recent-cities`).
- Botão de atualizar com animação e horário da última atualização.
- Fundo muda conforme dia/noite e condição do tempo.
- Tipografia Poppins (self-hosted via `@fontsource/poppins`) e cards de vidro (glassmorphism).
- Menu em folha inferior com “Sobre o site”, créditos da Open-Meteo e diálogo “Sobre”.
- Rodapé único estilo portfólio (Alan dos Santos · redes sociais · direitos reservados).
- Rolagem normal com a barra de rolagem oculta (sem barra visível).
- Banner de consentimento de cookies (LGPD) + página de Política de Privacidade.

## Extras da versão web

- Layout em duas colunas no desktop, com coluna lateral fixa:
  - **Condições atuais**: pressão, nebulosidade, direção e velocidade do vento, umidade e chuva agora.
  - **Resumo dos próximos 15 dias**: menor mínima, maior máxima, média das máximas, dias com chuva ≥ 50%, dia mais quente e dia mais chuvoso.
- **Condições atuais** e **Resumo dos próximos 15 dias**:
  - No desktop (≥ 1024px) ficam na coluna lateral fixa.
  - No celular e no tablet ficam logo abaixo de “Previsão para os próximos dias”, antes dos cards de Índice UV/Qualidade do Ar.
- Busca rápida no cabeçalho em telas grandes.
- Tabela de 15 dias com colunas extras de vento máximo, UV máximo e condição de cada dia.
- Pré-visualização hora a hora com 24 horas no desktop (12 no celular/tablet).

## Responsividade

- **Celular (≤ 520px)**: coluna única, cards de vidro, menu em folha inferior; rodapé com marca “AS Alan dos Santos” à esquerda, três redes sociais à direita e copyright centralizado; “Desenvolvedor Full-Stack” oculto.
- **Tablet (521–1023px)**: coluna única mais larga; rodapé compacto (63px) com marca à esquerda, redes à direita, copyright centralizado e role oculto; padding inferior dos cards de Índice UV/Qualidade do Ar reduzido para `10px` e páginas (`.home`, `.details`, `.search-page`) com `10px` de padding inferior.
- **Desktop (≥ 1024px)**: layout em duas colunas, menu centralizado, barra de busca no cabeçalho e rodapé completo em linha única (marca + role à esquerda, copyright no centro, redes à direita).

## Cookies e privacidade

- O módulo de consentimento fica em `src/cookies/` (copiado/adaptado de `@digytron/cookies` v0.1.2 — não depende da pasta `../cookies`).
- **`src/cookies/consentCore.ts`**: cookies first-party `dgx-cookies`, `dgx-cookie-analytics`, `dgx-cookie-marketing`, `dgx-cookie-version` e chave opaca `dgx-consent-id`; domínio auto-derivado do hostname; Consent Mode v2 (4 sinais); registro server-side opcional.
- **`src/cookies/gtag.ts`**: `ensureGtag()` e `initConsentDefault()`, chamado em `src/main.tsx` antes do render (4 sinais negados por padrão).
- **`src/cookies/CookiesBanner.tsx` + `CookiesBanner.css`**: banner fixo na parte inferior, com a mesma estrutura, animações, textos e lógica do SDK, adaptado à paleta do site:
  - Painel azul-marinho translúcido (`rgba(8,26,52,0.94)` + blur 28px), borda `var(--border)`, raio 18px, fonte Poppins.
  - Marca **DevTempo** (WeatherGlyph + wordmark) no lugar do logo Digytron.
  - Botão principal verde `#7ed957` com texto escuro `#052012`; botões secundários em pill; X circular; toggles verdes; links em azul-claro `#7cc3ff`.
  - Textos: “Usamos cookies para melhorar sua experiência.”, “Política de privacidade”, “Aceitar todos”, “Gerenciar”, “Confirmar escolha”, categorias Essenciais / Analytics · GA4 / Marketing.
  - Decisão gravada ao clicar em Aceitar todos, Confirmar escolha ou X (X grava `false/false`, revogado).
  - Reabertura programática: `window.dispatchEvent(new Event('dgx:open-cookies'))`.
  - Renderizado globalmente em `src/App.tsx` (aparece em `/`, `/details` e `/search`).
- **`public/privacidade.html`**: Política de Privacidade do site (adaptada do `DevTempo-Pro`), linkada pelo banner em `/privacidade.html`.
- Atualmente o site **não carrega** GA4/Google Ads; o Consent Mode v2 e o registro de consentimento já estão prontos para quando forem integrados.
- Em produção, os cookies são gravados no domínio raiz derivado automaticamente em domínio próprio (ex.: `.seudominio.com.br`); em `localhost`/IP e em hospedagens compartilhadas (`*.vercel.app`, `*.netlify.app`, `*.surge.sh`, `*.github.io` etc.) ficam no host atual (host-only), pois esses sufixos são públicos e o navegador rejeitaria o cookie. Se o domínio derivado for rejeitado, o código regrava no host atual.
- A decisão também fica em `localStorage` (`dgx-cookie-decision`) como reserva para quando o navegador bloqueia cookies; o banner aparece só na primeira visita e não reaparece nos carregamentos seguintes (reabertura apenas via `dgx:open-cookies`).

## Estrutura

```text
public/
  assets/            # favicon.png (64×64) e icon.png (1024×1024, apple-touch + manifest)
  manifest.webmanifest
  privacidade.html   # Política de Privacidade (estática)
src/
  pages/             # Home, Details, Search
  components/        # HeaderBar, HeroWeather, HourlyForecast, DailyForecast, UvGauge, InfoCards, SiteFooter, MenuSheet, WeatherGlyph...
  context/           # WeatherContext (cidade, dados, erro, refresh, localização)
  cookies/           # banner LGPD, consentCore, gtag e tipos
  services/          # openMeteo.ts (previsão, qualidade do ar e geocodificação)
  theme/             # paleta de cores usada em props/ícones (colors)
  types/             # contratos de dados
  utils/             # códigos WMO, UV, AQI, formatação, dicas e resumo do período
  hooks/             # useMediaQuery, useWeather
  styles/            # global.css (tema, layout e responsividade)
  App.tsx            # rotas `/`, `/search`, `/details`, fallback → `/` + CookiesBanner
  main.tsx           # fontes Poppins, CSS global, initConsentDefault() e render
```

> Não há `.env`/`.env.example`: o projeto usa apenas APIs públicas da Open-Meteo.

## Deploy

O build gera arquivos estáticos em `dist/`. O app usa rotas no cliente (`/details`, `/search`), então o fallback para `index.html` já vem configurado no repositório:

- **Vercel**: `vercel.json` (rewrite para `/index.html`, preservando `/assets/`, `/privacidade.html` e `/manifest.webmanifest`). Build: `npm run build` · Output: `dist`.
- **Netlify**: `public/_redirects` (`/* /index.html 200`), copiado para `dist/_redirects`. Build: `npm run build` · Publish directory: `dist`.
- **Servidor próprio**: servir `index.html` para qualquer rota desconhecida.

`/privacidade.html` é um arquivo estático copiado de `public/` para a raiz do `dist/` — funciona sem fallback.

## Tecnologias

React 19 · Vite 7 · TypeScript · React Router · @mdi/js · @fontsource/poppins

---

## Histórico de atualizações

> Ao concluir uma alteração, adicione uma entrada no topo desta seção com a data e o que mudou (arquivos, comportamento e validações executadas).

### 30/12/2026 — Barra de rolagem oculta, cards no celular e persistência dos cookies

- **Barras de rolagem**: removido o componente `PageScrollbar` (`src/components/PageScrollbar.tsx`, imports/JSX em `Home`, `Details` e `Search` e CSS `.page-scrollbar*`), que desenhava uma barra própria; a barra nativa foi ocultada globalmente em `global.css` (`scrollbar-width: none`, `-ms-overflow-style: none` e `::-webkit-scrollbar` com `display: none`/largura 0), mantendo a rolagem normal. `body` passou de `overflow-x: hidden` para `overflow-x: clip` para não criar um segundo contêiner de rolagem. As regras de scrollbar do painel de cookies também foram removidas.
- **Celular/tablet — Condições atuais e Resumo dos próximos 15 dias**: em `Home.tsx`, quando a tela tem menos de 1024px, os cards `CurrentConditionsCard` e `PeriodSummaryCard` são renderizados em `.home__extras` logo abaixo de “Previsão para os próximos dias” (antes dos cards de UV/Qualidade do Ar). No desktop continuam na coluna lateral `.home__aside`. Estilo `.home__extras` adicionado em `global.css`.
- **Banner de cookies aparecendo em todo carregamento**: corrigida a persistência em `src/cookies/consentCore.ts`.
  - `getCookieDomain` agora retorna domínio host-only (`''`) para sufixos públicos de hospedagem compartilhada (`vercel.app`, `netlify.app`, `surge.sh`, `github.io`, `pages.dev`, `web.app`, etc.) e trata sufixos com duas partes (`.com.br`, `.co.uk` etc.); antes derivava `.vercel.app`, que o navegador rejeita.
  - `persistConsent` verifica se os cookies foram realmente gravados e, se o domínio derivado falhar, regrava no host atual.
  - Decisão também salva em `localStorage` (`dgx-cookie-decision`) como reserva quando cookies estão bloqueados; `hasCurrentDecision` consulta cookie e localStorage.
- **Validação**: `npm run typecheck`, `npm run lint` e `npm run build` passaram. Testado no Chrome: celular 390×844 e tablet 820×1180 exibem os dois cards abaixo da previsão (sem overflow horizontal) e desktop 1440×900 mantém na lateral; rolagem funciona (`scrollY` altera) sem `.page-scrollbar` e com `scrollbar-width: none`; em host compartilhado `devtempo-web.surge.sh` (simulado) o banner aparece só na primeira visita, grava cookies host-only e localStorage, some no reload, permanece oculto com cookies limpos e reabre via `dgx:open-cookies`; sem erros no console.

### 29/12/2026 — Rodapé: hover azul e ícone de portfólio

- **`SiteFooter.tsx`**: removido o link/ícone do GitHub e adicionado o ícone de **portfólio** (globo em SVG inline, no mesmo traço dos demais, representando presença digital). Por enquanto fica apenas o ícone, sem link (`href: null`, renderizado como `span` com `aria-label="Portfólio"`), aguardando a URL.
- **`global.css`**: hover dos ícones do rodapé deixou de ser verde e passou a usar o azul da paleta (`--blue-soft` no ícone, borda `rgba(124,195,255,0.55)` e fundo `rgba(124,195,255,0.14)`); o ícone de portfólio também mostra `cursor: pointer`.
- Ordem final das redes: LinkedIn · Portfólio · Instagram.

### 29/12/2026 — Limpeza do projeto e documentação

- **Análise geral**: conferidos imports, exports, classes CSS, variáveis CSS, imagens públicas, dependências e arquivos de ambiente.
- **Removidos**:
  - `public/assets/splash-icon.png` e `public/assets/adaptive-icon.png` — imagens herdadas do Expo sem nenhuma referência no projeto web.
  - `.env` e `.env.example` — sobras da era OpenWeather (`VITE_OPENWEATHER_API_KEY`, `EXPO_PUBLIC_*`), não usadas pelo código (que usa Open-Meteo sem chave). ⚠️ Como a chave antiga estava versionada, recomenda-se revogá-la no painel do OpenWeather.
  - `src/theme/index.ts`: exports mortos `radius`, `screenPadding`, `fontFamily` e chaves de `colors` não utilizadas (`bgTop`, `bgMid`, `bgDeep`, `bgBottom`, `card`, `cardStrong`, `cardSoft`, `border`, `borderSoft`, `greenDark`, `blue`, `white`, `black`). Ficaram apenas as cores efetivamente usadas em props/ícones.
  - `src/styles/global.css`: variáveis `:root` sem uso (`--bg-top`, `--bg-mid`, `--bg-deep`, `--card-strong`, `--green-dark`, `--blue`, `--red`, `--yellow`, `--purple`, `--rain`, `--radius-sm`, `--radius-xl`).
  - `src/utils/weather.ts`: função `nextHours` (não usada) e export desnecessário de `PeriodSummary`.
  - `src/components/WeatherGlyph.tsx`: tipo `GlyphKind` deixou de ser exportado (uso apenas interno).
  - `src/cookies/`: removidos `ConsentState`/`CookiesBannerRef` (tipos sem uso), exports internos de `consentCore.ts`/`gtag.ts` e o barrel `index.ts` reduzido a `CookiesBanner` + `initConsentDefault`.
- **Corrigido**:
  - `public/manifest.webmanifest`: tamanho declarado de `favicon.png` corrigido de `192x192` para `64x64` (dimensão real do arquivo).
- **Mantidos**: `public/assets/favicon.png` (usado em `index.html`, manifest e privacidade) e `public/assets/icon.png` (apple-touch-icon e ícone do manifest).
- **Publicação**: adicionados `vercel.json` e `public/_redirects` com o fallback de rotas SPA (para `/details` e `/search` funcionarem em reload/acesso direto).
- **Validação**: `npm run typecheck`, `npm run lint` e `npm run build` verdes; nenhuma classe CSS órfã encontrada; smoke test do build de produção em `/`, `/details`, `/search`, `/privacidade.html` e rota inexistente sem erros de console ou requisições falhas.

### 29/12/2026 — Banner de cookies e Política de Privacidade

- Integrado o SDK de consentimento `@digytron/cookies` (v0.1.2) de forma vendorizada em `src/cookies/`.
- Adaptação visual ao padrão do DevTempo Web (painel de vidro azul-marinho, Poppins, verde `#7ed957` com texto escuro, links azul-claro, marca DevTempo com WeatherGlyph).
- `src/main.tsx` chama `initConsentDefault()` antes do render; `src/App.tsx` renderiza `<CookiesBanner surface="devtempo-web" />` em todas as rotas.
- Criada `public/privacidade.html` (link do banner em `/privacidade.html`), com texto adaptado para o site (inclui seção de cookies/consentimento).
- Validado via preview + Chrome headless em 1600×900, 820×1180 e 390×844: banner em `/`, `/details` e `/search`; Aceitar todos/Confirmar/X; cookies e Consent Mode v2 gravados; banner oculto após reload; `dgx:open-cookies` reabre; sem erros no console.

### 29/12/2026 — Ajustes de layout, rodapé, menu e responsividade

- **Rodapé único estilo portfólio** (`SiteFooter.tsx` + CSS em `global.css`) substituindo o rodapé anterior:
  - Desktop: marca + “Desenvolvedor Full-Stack” à esquerda, copyright no centro e redes sociais à direita.
  - Celular (≤ 520px): marca “AS Alan dos Santos” à esquerda, redes à direita, “Desenvolvedor Full-Stack” oculto e copyright centralizado em linha própria.
  - Tablet (521–1023px): rodapé compacto (63px de altura, paddings 8/6px, marca 20px, nome 12,5px, sociais 30px com gap 7px, copyright 11px/14px), role oculto e copyright centralizado.
- **Scrollbar customizada** (`PageScrollbar.tsx`): barra fina que passa por trás do cabeçalho e do rodapé; scrollbar nativa oculta.
- **Menu e Sobre** (`MenuSheet.tsx`): botão X circular com rotação de 90° no hover sem alterar a cor; diálogo “Sobre o site” com fatos do app, créditos e links da Open-Meteo.
- **Cards de Índice UV e Qualidade do Ar (tablet)**: `.metric-card__content` com `padding-bottom` reduzido de 13px → 12px → **10px** (altura final 162,39px). Páginas `.home`, `.details` e `.search-page` com padding inferior de 10px no tablet.
- Validado em 1600×900, 820×1180, 912×1368 e 390×844 sem overflow horizontal.

### 29/12/2026 — Port completo para web (base)

- Recriada a experiência do DevTempo Pro em React 19 + Vite 7 + TypeScript, com dados reais da Open-Meteo (sem dados falsos).
- Criadas as telas `Home`, `Details` (`/details`) e `Search` (`/search`), com roteamento via React Router e fallback de rotas desconhecidas para `/`.
- Componentes: `HeaderBar`, `HeroWeather`, `HourlyForecast`, `DailyForecast`, `UvGauge`, `InfoCards`, `UvIndexCard`, `AirQualityCard`, `StatsBar`, `DesktopRail`, `TipCard`, `LocationPill`, `MenuSheet`, `MethodStates`, `PageHeader`, `PageScrollbar`, `ScreenBackground`, `SectionTitle`, `SiteFooter`, `SunCloudArt` e `WeatherGlyph`.
- Estado global em `WeatherContext` (cidade, recentes, carregamento, erro, refresh e geolocalização) com persistência em `localStorage`.
- Serviço `openMeteo.ts` integrando previsão, qualidade do ar e geocodificação; utilitários de códigos WMO, UV, AQI, formatação, dicas e resumo de 15 dias.
- Layout desktop com rail lateral, busca no cabeçalho e 24h na faixa horária; celular/tablet com coluna única, menu inferior e 12h na faixa horária.
- PWA básico: `manifest.webmanifest`, `favicon.png`, `icon.png` e `theme-color`.
