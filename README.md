# Villa Bernô | Site Oficial (React + Vite)

Landing page interativa da **Villa Bernô (São Bernardo do Campo - SP)**, com foco em conversão de reservas, presença digital da casa e experiência visual moderna.

## Visão Geral

Este projeto foi construído para ser rápido, responsivo e fácil de manter. Ele concentra:

- Identidade visual da Villa Bernô com azul principal `#013ef0`
- Navegação fixa com versão mobile moderna
- Seções de hero, experiência, agenda, fotos, avaliações, contato e localização
- Carrosséis automáticos (marketing, fotos e avaliações)
- CTA de reserva em destaque (WhatsApp)
- Integração com Instagram, Flickr e Google Maps

## Stack Técnica

- **React 19**
- **Vite 8**
- **JavaScript (ESM)**
- **CSS global com tokens de design**
- **ESLint 9**

## Estrutura do Projeto

```txt
site/
  public/
    favicon.png
  scripts/
    sync-gallery.mjs
  src/
    app/
      App.jsx
    assets/
      images/
        gallery/                 # imagens copiadas automaticamente da raiz do projeto
        villa-berno-logo.jpg
        villa-berno-wordmark.png
    components/
      common/
        AutoCarousel.jsx
        PrimaryButton.jsx
        SectionTitle.jsx
        SocialIcon.jsx
      layout/
        Header.jsx
    data/
      galleryAssets.js
      siteContent.js             # textos, links e dados principais do site
    hooks/
      useInteractivePage.js
    pages/
      HomePage.jsx
    sections/home/
      AboutSection.jsx
      ContactSection.jsx
      FooterSection.jsx
      HeroSection.jsx
      MapSection.jsx
      MarketingCarouselSection.jsx
      PhotosSection.jsx
      ReviewsSection.jsx
      ScheduleSection.jsx
    styles/
      global.css
      tokens.css
    main.jsx
  index.html
  package.json
  README.md
```

## Pré-Requisitos

- Node.js 20+
- npm 10+

## Como Rodar Localmente

```bash
npm install
npm run dev
```

A aplicação abre normalmente em `http://localhost:5173`.

## Scripts Disponíveis

```bash
npm run dev         # ambiente de desenvolvimento
npm run build       # build de produção
npm run preview     # sobe preview local da build
npm run lint        # valida padrão de código
npm run sync:gallery
```

### Script de Galeria (`sync:gallery`)

O script copia imagens da **raiz do projeto** para `src/assets/images/gallery`.

Extensões aceitas:
- `.jpg`
- `.jpeg`
- `.png`
- `.webp`
- `.avif`

Fluxo recomendado:

1. Coloque as fotos na raiz de `site/`
2. Rode `npm run sync:gallery`
3. As imagens serão copiadas para `src/assets/images/gallery`
4. Depois, você pode remover as imagens da raiz

## Conteúdo e Personalização

Toda a base textual e links principais estão em:

- `src/data/siteContent.js`

Ali você consegue editar:

- Nome da casa
- Cidade
- Tagline e descrição
- Endereço
- Links de WhatsApp / Instagram / Maps / Flickr
- Agenda semanal
- Slides de marketing
- Avaliações

## Qualidade e Boas Práticas

Antes de publicar, execute:

```bash
npm run lint
npm run build
```

Se os dois passarem, o projeto está pronto para deploy.

## Deploy na Vercel

### Opção 1 (Dashboard)

1. Crie/acesse um projeto na Vercel
2. Conecte o repositório GitHub
3. Configure:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Faça deploy

### Opção 2 (CLI)

```bash
npm i -g vercel
vercel
vercel --prod
```

## Links Oficiais da Operação

- Instagram: <https://instagram.com/villaberno>
- WhatsApp (reserva): <https://api.whatsapp.com/send/?phone=5511947006739&text&type=phone_number&app_absent=0>
- Localização: <https://maps.app.goo.gl/4pMqACvXjPkPyHNu9>
- Álbum de fotos: <https://www.flickr.com/photos/201527024@N05/albums/>

## Licença

Projeto privado para uso da equipe Villa Bernô.
