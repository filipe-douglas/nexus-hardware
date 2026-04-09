import React from 'react'
import { products } from '../data/products'
import { Product } from '../types'
import { ProductCard } from '../components/ui/ProductCard'
import { Flame } from 'lucide-react'

interface OffersPageProps {
  onAddToCart: (product: Product) => void
  onToggleWishlist: (id: number) => void
  isWishlisted: (id: number) => boolean
}

export const OffersPage: React.FC<OffersPageProps> = ({
  onAddToCart, onToggleWishlist, isWishlisted,
}) => {
  const onSale = products.filter(p => p.badge === 'sale' || p.originalPrice)
  const hot = products.filter(p => p.badge === 'hot')

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
      {/* Hero banner */}
      <div className="relative overflow-hidden rounded border border-brand-orange/30 bg-surface-800 p-10 text-center clip-corner-lg">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="relative z-10">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
            <Flame size={12} /> PROMOÇÕES EXCLUSIVAS
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-white tracking-wide mb-3">
            OFERTAS <span className="text-gradient-orange">IMPERDÍVEIS</span>
          </h1>
          <p className="text-zinc-400 max-w-md mx-auto">
            Os melhores produtos com os melhores preços. Válido enquanto durar o estoque.
          </p>
        </div>
        <div className="absolute right-8 bottom-4 text-brand-orange/10 font-display text-[100px] leading-none select-none">%</div>
      </div>

      {/* Flash sale */}
      <section>
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-1">🔥 RELÂMPAGO</p>
            <h2 className="font-display text-3xl text-white tracking-wide">MAIS QUENTES</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {hot.map(p => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onToggleWishlist={onToggleWishlist} isWishlisted={isWishlisted(p.id)} />
          ))}
        </div>
      </section>

      {/* On sale */}
      <section>
        <div className="mb-6">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-1">// DESCONTO APLICADO</p>
          <h2 className="font-display text-3xl text-white tracking-wide">TODOS EM PROMOÇÃO</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {onSale.map(p => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onToggleWishlist={onToggleWishlist} isWishlisted={isWishlisted(p.id)} />
          ))}
        </div>
      </section>
    </div>
  )
}
