import React, { useState } from 'react'
import { ArrowRight, Flame } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../../data/products'
import { ProductCard } from '../ui/ProductCard'
import { Product } from '../../types'

const TABS = [
  { id: 'hot', label: 'Em Destaque', filter: (p: Product) => p.badge === 'hot' },
  { id: 'new', label: 'Novidades', filter: (p: Product) => p.badge === 'new' },
  { id: 'sale', label: 'Ofertas', filter: (p: Product) => p.badge === 'sale' },
  { id: 'bestseller', label: 'Mais Vendidos', filter: (p: Product) => p.badge === 'bestseller' },
]

interface FeaturedProductsProps {
  onAddToCart: (product: Product) => void
  onToggleWishlist: (id: number) => void
  isWishlisted: (id: number) => boolean
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [activeTab, setActiveTab] = useState('hot')
  const tab = TABS.find(t => t.id === activeTab)!
  const featured = products.filter(tab.filter).slice(0, 8)

  return (
    <section className="bg-surface-800/40 border-y border-surface-600 py-14">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
              <Flame size={11} /> // SELECIONADOS PARA VOCÊ
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-white tracking-wide">PRODUTOS EM DESTAQUE</h2>
          </div>
          <Link
            to="/catalogo"
            className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-brand-orange transition-colors font-mono whitespace-nowrap"
          >
            Ver catálogo completo <ArrowRight size={14} />
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 border-b border-surface-600">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-2.5 text-sm font-medium transition-all duration-200
                border-b-2 -mb-px
                ${activeTab === tab.id
                  ? 'border-brand-orange text-brand-orange'
                  : 'border-transparent text-zinc-500 hover:text-zinc-300'}
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={isWishlisted(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
