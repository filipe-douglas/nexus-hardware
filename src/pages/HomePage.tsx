import React from 'react'
import { HeroSection } from '../components/sections/HeroSection'
import { CategoriesGrid } from '../components/sections/CategoriesGrid'
import { FeaturedProducts } from '../components/sections/FeaturedProducts'
import { PromoBanner } from '../components/sections/PromoBanner'
import { Product } from '../types'
import { products } from '../data/products'
import { ProductCard } from '../components/ui/ProductCard'
import { Link } from 'react-router-dom'
import { ArrowRight, Award } from 'lucide-react'

interface HomePageProps {
  onAddToCart: (product: Product) => void
  onToggleWishlist: (id: number) => void
  isWishlisted: (id: number) => boolean
}

export const HomePage: React.FC<HomePageProps> = ({
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const topRated = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4)

  return (
    <>
      <HeroSection />
      <CategoriesGrid />
      <PromoBanner />
      <FeaturedProducts
        onAddToCart={onAddToCart}
        onToggleWishlist={onToggleWishlist}
        isWishlisted={isWishlisted}
      />

      {/* Top rated */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
              <Award size={11} /> // MELHORES AVALIADOS
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-white tracking-wide">
              TOP AVALIADOS
            </h2>
          </div>
          <Link to="/catalogo?sort=rating" className="hidden sm:flex items-center gap-1.5 text-sm text-zinc-500 hover:text-brand-orange transition-colors font-mono">
            Ver mais <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {topRated.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={isWishlisted(product.id)}
            />
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="max-w-7xl mx-auto px-4 pb-14">
        <div className="relative overflow-hidden rounded border border-surface-500 bg-surface-800 p-10 text-center clip-corner-lg">
          <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
          <div className="absolute inset-0 bg-hero-gradient" />
          <div className="relative z-10">
            <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-3">
              // CONSTRUA SEU SETUP IDEAL
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-white tracking-wide mb-3">
              MONTE SEU PC
            </h2>
            <p className="text-zinc-400 max-w-lg mx-auto mb-6">
              Use nossa ferramenta de montagem para encontrar os componentes compatíveis e montar o PC perfeito para o seu budget.
            </p>
            <Link to="/montador">
              <button className="px-8 py-3.5 bg-brand-orange text-white font-medium rounded hover:bg-brand-orange-glow transition-colors shadow-orange-md hover:shadow-orange-lg clip-corner">
                Iniciar Montagem <ArrowRight className="inline ml-2" size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
