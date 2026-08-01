# mirr.to — V1 iOS App Prototype

Protótipo de front-end (React) do app **mirr.to**, um coach emocional em formato de app iOS. Importado de um pacote de handoff de design/dev.

## Estrutura

- `index.html` — entrada principal do protótipo interativo (carrega os `.jsx` via Babel standalone no navegador, sem build step).
- `Ready to Dev.html` — versão de handoff/canvas com as telas prontas para dev.
- `mirr.to V1 - iOS App.html` — export estático autocontido (bundle único, sem dependências externas) do protótipo completo.
- `mirr Home - Dark Refresh.html` — variação de tela (Home, tema escuro).
- `index-print-1uk6a76.html` — versão para impressão/PDF do handoff.
- `*.jsx` — componentes React do app:
  - `mirr-app.jsx` — shell de navegação, tab bar, sheets, tweaks de persona do coach.
  - `mirr-atoms.jsx` — componentes atômicos/base.
  - `mirr-chat.jsx` — tela de chat com o coach.
  - `mirr-data.jsx` — dados mock/estado.
  - `mirr-extras.jsx`, `mirr-nudge.jsx`, `mirr-screens-a.jsx`, `mirr-screens-b.jsx` — telas adicionais.
  - `ios-frame.jsx` — moldura de dispositivo iOS.
  - `tweaks-panel.jsx` — painel de customização (tema, persona etc).
  - `handoff-canvas.jsx` — canvas do documento de handoff.
- `assets/` — ilustrações e ícones usados pelo app.
- `screenshots/` — capturas de tela do protótipo.
- `uploads/` — materiais de referência: paleta de cores, favicon, pitch deck, wireframes e os backlogs de produto/UI-UX em CSV (`mirr_product_spec.xlsx - Backlog.csv`, `mirr_uiux_spec.xlsx - UI·UX Backlog.csv`).

## Como rodar localmente

Os arquivos `index.html` e `Ready to Dev.html` carregam os `.jsx` dinamicamente via `fetch`, então **precisam ser servidos por um servidor HTTP local** (não funcionam abrindo direto com `file://`):

```bash
npx serve .
# ou
python3 -m http.server 8000
```

Depois acesse `http://localhost:PORT/index.html`.

Alternativamente, `mirr.to V1 - iOS App.html` é um bundle estático autocontido e pode ser aberto diretamente no navegador.

Não há `package.json` — este é um protótipo estático (React 18 UMD + Babel standalone via CDN), sem processo de build.
