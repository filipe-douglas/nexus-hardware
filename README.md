# ⚡ NEXUS Hardware Store

> E-commerce de hardware completo — React 18 · Vite · TypeScript · Tailwind CSS · Lucide

![NEXUS Hardware](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)
![React](https://img.shields.io/badge/React-18.3-61dafb?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178c6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4-646cff?style=flat-square&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss)

---

## 📋 Sobre o Projeto

Frontend completo de um e-commerce especializado em hardware para PC — placas de vídeo, processadores, memórias, armazenamento, coolers, fontes, gabinetes e periféricos.

O design segue uma estética **industrial-futurista**: dark theme com laranja elétrico como cor de acento, tipografia display `Bebas Neue`, código mono `JetBrains Mono` e corpo `DM Sans`.

> **Nota:** O painel de administrador **não está incluído** — será acoplado ao painel de vendas separado.

---

## ✨ Funcionalidades

### Páginas
| Rota | Página | Descrição |
|------|--------|-----------|
| `/` | Home | Hero slider animado, categorias, promos, destaques, top avaliados |
| `/catalogo` | Catálogo | Filtros, ordenação, paginação, visualização grid/lista |
| `/produto/:id` | Detalhe | Fotos, specs, tabs (especificações, descrição, avaliações), relacionados |
| `/ofertas` | Ofertas | Produtos em promoção e destaque |
| `/wishlist` | Wishlist | Lista de favoritos do usuário |
| `/montador` | Monte seu PC | Configurador de build com 8 slots de componentes |
| `/checkout` | Checkout | Fluxo 2 etapas: dados pessoais + pagamento |

### Componentes UI reutilizáveis (`components/ui/`)
- **`Badge`** — new / sale / hot / bestseller / outofstock
- **`Button`** — 5 variantes (primary, secondary, ghost, outline, danger) + 3 tamanhos
- **`Rating`** — Estrelas + nota numérica + contagem de avaliações
- **`Input`** — Com ícone, label, mensagem de erro
- **`Pagination`** — Ellipsis automático, prev/next, scroll to top
- **`ProductCard`** — Modos grid e lista, hover overlay, wishlist toggle
- **`CartDrawer`** — Drawer lateral com qty controls, subtotal, CTA
- **`FilterSidebar`** — Accordions: categoria, faixa de preço, marcas, disponibilidade
- **`SearchModal`** — Atalho ⌘K / Ctrl+K, busca em tempo real, sugestões populares

### Features de UX
- 🔍 **Busca global** com atalho de teclado (⌘K)
- 🛒 **Carrinho persistente** no estado da sessão
- ❤️ **Wishlist** com toggle em qualquer card
- 🔄 **Filtros encadeados** com chips removíveis
- 📄 **Paginação** com 12 itens por página
- 📱 **Totalmente responsivo** (mobile-first)
- 🖼️ **Fallback de imagem** com ícone decorativo
- 🎨 **Mega menu** com todas as categorias no desktop

---

## 🚀 Como Rodar

### Pré-requisitos
- Node.js **18+**
- npm **9+**

### Instalação e execução

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/nexus-hardware.git
cd nexus-hardware

# 2. Instale as dependências
npm install

# 3. Rode em modo desenvolvimento
npm run dev
```

Acesse: **http://localhost:5173**

### Outros scripts

```bash
npm run build    # Build de produção (TypeScript + Vite)
npm run preview  # Preview do build de produção
```

---

## 🗂️ Estrutura do Projeto

```
nexus-hardware/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
└── src/
    ├── main.tsx                        # Entry point
    ├── App.tsx                         # Roteamento (React Router v6)
    ├── index.css                       # Tokens globais, utilitários, scrollbar
    │
    ├── types/
    │   └── index.ts                    # Product, CartItem, FilterState, SortOption...
    │
    ├── data/
    │   └── products.ts                 # 28 produtos mockados + categorias + marcas
    │
    ├── hooks/
    │   ├── useCart.ts                  # add / remove / updateQty / clear / total
    │   └── useWishlist.ts              # toggle / isWishlisted / count
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Layout.tsx              # Wrapper: Navbar + children + Footer
    │   │   ├── Navbar.tsx              # Sticky, mega menu, busca, carrinho, wishlist
    │   │   └── Footer.tsx              # Links, newsletter, crédito "Dev by Azalea"
    │   │
    │   ├── sections/                   # Seções da Home
    │   │   ├── HeroSection.tsx         # Slider 3 slides com auto-play e dots
    │   │   ├── CategoriesGrid.tsx      # Grid 9 categorias com ícones coloridos
    │   │   ├── FeaturedProducts.tsx    # Tabs: Destaque / Novidades / Ofertas / Top
    │   │   └── PromoBanner.tsx         # Banner 30% OFF + frete grátis + parcelamento
    │   │
    │   └── ui/                         # Componentes reutilizáveis
    │       ├── Badge.tsx
    │       ├── Button.tsx
    │       ├── Rating.tsx
    │       ├── Input.tsx
    │       ├── Pagination.tsx
    │       ├── ProductCard.tsx
    │       ├── CartDrawer.tsx
    │       ├── FilterSidebar.tsx
    │       └── SearchModal.tsx
    │
    └── pages/
        ├── HomePage.tsx
        ├── CatalogPage.tsx
        ├── ProductDetailPage.tsx
        ├── OffersPage.tsx
        ├── WishlistPage.tsx
        ├── CheckoutPage.tsx
        ├── PCBuilderPage.tsx
        └── NotFoundPage.tsx
```

---

## 🎨 Design System

### Paleta de Cores

| Token | Hex | Uso |
|-------|-----|-----|
| `brand-orange` | `#FF6B00` | Acento principal, CTAs, destaques |
| `brand-orange-glow` | `#FF8C33` | Hover states |
| `surface-900` | `#0A0A0B` | Background base |
| `surface-800` | `#111114` | Cards, drawers |
| `surface-700` | `#18181C` | Inputs, hover |
| `surface-500` | `#26262E` | Borders padrão |

### Tipografia

| Fonte | Uso |
|-------|-----|
| `Bebas Neue` | Títulos, preços, badges grandes |
| `DM Sans` | Corpo do texto, parágrafos |
| `JetBrains Mono` | Labels técnicos, specs, categorias |

---

## 🔧 Stack Técnica

- **[React 18](https://react.dev)** — UI com hooks funcionais
- **[React Router v6](https://reactrouter.com)** — Roteamento client-side
- **[TypeScript 5](https://www.typescriptlang.org)** — Tipagem estática completa
- **[Vite 5](https://vitejs.dev)** — Build tool ultrarrápido
- **[Tailwind CSS 3](https://tailwindcss.com)** — Utility-first styling com tema customizado
- **[Lucide React](https://lucide.dev)** — Ícones SVG consistentes

---

## 📦 Integração com Backend

Os dados atualmente são mockados em `src/data/products.ts`. Para conectar a uma API real, substitua as importações de dados pelos seus endpoints:

```typescript
// Exemplo: trocar dados mock por API
const { data: products } = useSWR('/api/products', fetcher)

// Ou com React Query:
const { data: products } = useQuery({ queryKey: ['products'], queryFn: fetchProducts })
```

Os hooks `useCart` e `useWishlist` podem ser adaptados para persistência com `localStorage` ou sincronização com backend de carrinho.

---

## 🚀 Deploy

### Vercel (recomendado)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Faça upload da pasta dist/ no painel do Netlify
# Ou conecte o repositório GitHub diretamente
```

### Docker
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

---

## 📝 Licença

MIT © NEXUS Hardware Store

---

<div align="center">
  <sub>Development by <strong>Azalea</strong></sub>
</div>
