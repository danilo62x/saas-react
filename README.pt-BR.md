# SaaS / React

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Produto SaaS completo em React 19 + TypeScript + Vite 6 + Tailwind CSS v4: landing, pricing (mensal/anual), auth, onboarding e app autenticado (dashboard com ApexCharts, projetos, equipe, billing/assinatura, configurações + chaves de API). i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Landing + Pricing (toggle mensal/anual) + Features + FAQ
- Auth + onboarding (wizard) com guard de rotas
- Dashboard com KPIs e gráficos ApexCharts
- Equipe (convites/papéis), Projetos, Billing/assinatura
- Configurações: perfil, conta, chaves de API, integrações
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Landing: Hero, features, social proof, planos
- Dashboard: KPIs, gráficos, uso vs. plano
- Billing: Plano, método de pagamento, faturas
- Configurações: Perfil, API keys, integrações

## Stack

- React 19
- TypeScript
- Vite 6
- Tailwind CSS v4
- Zustand
- React Router 7
- ApexCharts
- Formik

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `admin@saas.com` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  app, layout, marketing, ui
├── data/
├── hooks/
├── i18n/  locales
├── lib/
├── pages/  app, marketing
├── stores/
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- Vue 3: https://github.com/danilo62x/saas-vue3
- Angular 19: https://github.com/danilo62x/saas-angular
- Laravel 11: https://github.com/danilo62x/saas-laravel
- HTML estático: https://github.com/danilo62x/saas-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
