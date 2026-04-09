import React, { useState } from 'react'
import { ShoppingCart, Heart, Eye, Zap } from 'lucide-react'
import { Product } from '../../types'
import { Badge } from './Badge'
import { Rating } from './Rating'
import { Button } from './Button'
import { useNavigate } from 'react-router-dom'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
  onToggleWishlist: (productId: number) => void
  isWishlisted: boolean
  viewMode?: 'grid' | 'list'
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  viewMode = 'grid',
}) => {
  const [imageError, setImageError] = useState(false)
  const [added, setAdded] = useState(false)
  const navigate = useNavigate()

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!product.inStock) return
    onAddToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation()
    onToggleWishlist(product.id)
  }

  const handleCardClick = () => {
    navigate(`/produto/${product.id}`)
  }

  if (viewMode === 'list') {
    return (
      <div
        onClick={handleCardClick}
        className="
          group relative flex gap-5 p-4
          bg-surface-800 border border-surface-500
          hover:border-brand-orange/30
          rounded transition-all duration-300 cursor-pointer
          hover:shadow-card hover:bg-surface-700
          animate-fade-in
        "
      >
        {/* Image */}
        <div className="relative w-40 h-32 flex-shrink-0 overflow-hidden rounded bg-surface-700">
          {!imageError ? (
            <img
              src={product.image}
              alt={product.name}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Zap size={32} className="text-brand-orange/30" />
            </div>
          )}
          {product.badge && (
            <div className="absolute top-2 left-2">
              <Badge variant={product.badge} />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-2 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-mono text-brand-orange uppercase tracking-wider mb-0.5">
                {product.brand}
              </p>
              <h3 className="text-white font-medium text-sm leading-snug line-clamp-2 group-hover:text-brand-orange-glow transition-colors">
                {product.name}
              </h3>
            </div>
            <button
              onClick={handleWishlist}
              className="flex-shrink-0 p-1.5 rounded hover:bg-surface-500 transition-colors"
            >
              <Heart
                size={16}
                className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-zinc-600 hover:text-red-400'}
              />
            </button>
          </div>

          <Rating value={product.rating} count={product.reviewCount} size="sm" />

          <p className="text-xs text-zinc-500 line-clamp-1">{product.description}</p>

          {/* Specs preview */}
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(product.specs).slice(0, 3).map(([key, val]) => (
              <span
                key={key}
                className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-600 text-zinc-400 border border-surface-400"
              >
                {val}
              </span>
            ))}
          </div>
        </div>

        {/* Price + CTA */}
        <div className="flex-shrink-0 flex flex-col items-end justify-between gap-3 w-44">
          <div className="text-right">
            {product.originalPrice && (
              <div className="flex items-center justify-end gap-1.5 mb-0.5">
                <span className="text-xs text-zinc-500 line-through">
                  R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
                {discount && (
                  <span className="text-[10px] font-mono bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded">
                    -{discount}%
                  </span>
                )}
              </div>
            )}
            <p className="text-xl font-display text-white">
              R${' '}
              <span className="text-brand-orange">
                {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </p>
            <p className="text-[10px] text-zinc-500 mt-0.5">
              em até 12x sem juros
            </p>
          </div>

          {!product.inStock ? (
            <Badge variant="outofstock" />
          ) : (
            <Button
              variant={added ? 'secondary' : 'primary'}
              size="sm"
              onClick={handleAddToCart}
              className="w-full"
            >
              <ShoppingCart size={14} />
              {added ? 'Adicionado!' : 'Adicionar'}
            </Button>
          )}
        </div>
      </div>
    )
  }

  // Grid mode
  return (
    <div
      onClick={handleCardClick}
      className="
        group relative flex flex-col
        bg-surface-800 border border-surface-500
        hover:border-brand-orange/40
        rounded overflow-hidden
        transition-all duration-300 cursor-pointer
        hover:shadow-orange-sm hover:-translate-y-0.5
        animate-slide-up
        clip-corner
      "
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-6 h-6 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-0 right-0 w-6 h-6 bg-brand-orange/20 border-l border-b border-brand-orange/30" />
      </div>

      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-surface-700">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-surface-600">
            <Zap size={48} className="text-brand-orange/20" />
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-surface-900/0 group-hover:bg-surface-900/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <button
            onClick={(e) => { e.stopPropagation(); navigate(`/produto/${product.id}`) }}
            className="flex items-center gap-2 px-3 py-1.5 bg-surface-800/90 rounded border border-surface-400 text-zinc-300 text-xs font-mono hover:border-brand-orange/50 hover:text-brand-orange transition-all"
          >
            <Eye size={13} /> Ver Detalhes
          </button>
        </div>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badge && <Badge variant={product.badge} />}
          {discount && (
            <span className="text-[10px] font-mono bg-green-500/20 text-green-400 border border-green-500/30 px-1.5 py-0.5 rounded">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 p-1.5 rounded bg-surface-800/80 backdrop-blur-sm border border-surface-500 hover:border-red-500/40 transition-all"
        >
          <Heart
            size={14}
            className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-zinc-500 hover:text-red-400'}
          />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2.5 p-4 flex-1">
        <div>
          <p className="text-[10px] font-mono text-brand-orange uppercase tracking-widest mb-1">
            {product.brand} · {product.subcategory}
          </p>
          <h3 className="text-sm font-medium text-zinc-200 leading-snug line-clamp-2 group-hover:text-white transition-colors">
            {product.name}
          </h3>
        </div>

        <Rating value={product.rating} count={product.reviewCount} size="sm" />

        {/* Price */}
        <div className="mt-auto pt-2 border-t border-surface-500">
          {product.originalPrice && (
            <span className="text-xs text-zinc-500 line-through">
              R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          )}
          <p className="text-lg font-display text-white leading-tight">
            R${' '}
            <span className="text-brand-orange">
              {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </p>
          <p className="text-[10px] text-zinc-500">12x de R$ {(product.price / 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        </div>

        {/* CTA */}
        <div className="mt-2">
          {!product.inStock ? (
            <div className="flex items-center justify-center py-2 rounded border border-surface-400 bg-surface-700">
              <span className="text-xs text-zinc-500 font-mono">ESGOTADO</span>
            </div>
          ) : (
            <Button
              variant={added ? 'secondary' : 'primary'}
              size="sm"
              fullWidth
              onClick={handleAddToCart}
            >
              <ShoppingCart size={14} />
              {added ? 'Adicionado!' : 'Adicionar ao Carrinho'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
