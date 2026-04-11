# NORDE 
**A Autoridade B2B do Nordeste**

NORDE (anteriormente estruturado como SalesClub) é um protótipo de *Single Page Application* de Elite, construído para atuar como o principal Marketplace Curado de influenciadores de negócios (KOLs) e Parceiros de Execução (Assessorias, Tecnologias e Marketing) no Nordeste brasileiro.

## 🚀 Sobre o Projeto (Visão Executiva)

Fugindo das métricas de vaidade das mentes de consumo tradicional (likes/followers), a NORDE conecta líderes empresariais da região buscando estruturação de máquina de vendas com os 5% de executivos que realmente influenciam compras e geram autoridade - com foco na performance do CAC (Custo de Aquisição de Cliente).

Foi desenhado sob as premissas de UX B2B premium:
*   Filtros Assíncronos "Zero-Reload".
*   *Smart Empty States* convertendo ausência em captura de Leads.
*   Modais nativos protegendo interações complexas (Prova de Conflito CNAE e Auditoria *Skin In The Game*).

## 🛠️ Stack Tecnológica e Arquitetura

O Front-end está empacotado para máxima performance via **Vite**, o empacotador de build subjacente. A arquitetura de base do motor dispensa pesados frameworks React para entregar velocidade absoluta através de:

- **HTML5 Nativo:** Semântica voltada para acessibilidade e rapidez.
- **CSS3 Vanilla (Estilo "Premium Business"):** Escalonável através de CSS Variables enxutas e design reativo. 
- **ES6 JavaScript:** Lógica pesada de "Single Page" gerenciadora de estados de Modal e Arrays de Filtros embutidos no DOM.
- **Vite CLI:** Servidor de Dev HMR superápido e unificador de assets para exportação estática imediata.

## 💻 Instalação Local e Execução

Para testar ou debugar o design na sua própria máquina (Exige Node.js instalado):

```sh
# 1. Instale as dependências (empacotador)
npm install

# 2. Rode o ambiente de desenvolvimento local (HMR)
npm run dev

# 3. Compile para produção (O resultado irá para a pasta /dist)
npm run build
```

## 🌐 Deploy para Produção (Vercel)

Esta aplicação está 100% pronta ("Production-Ready") para instâncias de Host Static como **Vercel** ou **Netlify**.

1. Crie um projeto em seu painel Vercel apontado para o seu repositório Github.
2. Nas configurações de *Build*:
   - **Framework Preset / Override:** `Vite`
   - **Build Command:** `npm run build` ou `vite build`
   - **Output Directory:** `dist`
3. Variáveis de Ambiente (`.env`): *Nenhuma variável do sistema (segredada) é requerida nesta fase de front-end estático.*