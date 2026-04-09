import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ShoppingCart, Heart, ChevronRight, Star, Shield,
  Truck, RotateCcw, Plus, Minus, Zap, CheckCircle,
} from 'lucide-react'
import { products } from '../data/products'
import { Product } from '../types'
import { Badge } from '../components/ui/Badge'
import { Rating } from '../components/ui/Rating'
import { Button } from '../components/ui/Button'
import { ProductCard } from '../components/ui/ProductCard'

interface ProductDetailPageProps {
  onAddToCart: (product: Product, qty?: number) => void
  onToggleWishlist: (id: number) => void
  isWishlisted: (id: number) => boolean
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === Number(id))
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [activeTab, setActiveTab] = useState<'specs' | 'description' | 'reviews'>('specs')
  const [imageError, setImageError] = useState(false)

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="font-display text-4xl text-zinc-600 mb-4">PRODUTO NÃO ENCONTRADO</p>
        <Button variant="outline" onClick={() => navigate('/catalogo')}>
          Voltar ao Catálogo
        </Button>
      </div>
    )
  }

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  const handleAddToCart = () => {
    onAddToCart(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs font-mono text-zinc-600">
        <Link to="/" className="hover:text-brand-orange transition-colors">Home</Link>
        <ChevronRight size={11} />
        <Link to="/catalogo" className="hover:text-brand-orange transition-colors">Catálogo</Link>
        <ChevronRight size={11} />
        <Link to={`/catalogo?categoria=${product.category}`} className="hover:text-brand-orange transition-colors capitalize">
          {product.category}
        </Link>
        <ChevronRight size={11} />
        <span className="text-zinc-400 truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Product main */}
      <div className="grid lg:grid-cols-2 gap-10">
        {/* Image */}
        <div className="space-y-3">
          <div className="relative rounded overflow-hidden border border-surface-500 bg-surface-800 aspect-[4/3]">
            {!imageError ? (
              <img
                src={product.image}
                alt={product.name}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Zap size={64} className="text-brand-orange/20" />
              </div>
            )}
            {product.badge && (
              <div className="absolute top-4 left-4">
                <Badge variant={product.badge} />
              </div>
            )}
            {discount && (
              <div className="absolute top-4 right-4">
                <span className="text-xs font-mono bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-1 rounded">
                  -{discount}%
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-5">
          <div>
            <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-1">
              {product.brand} · {product.subcategory}
            </p>
            <h1 className="text-2xl font-semibold text-white leading-snug">{product.name}</h1>
          </div>

          <Rating value={product.rating} count={product.reviewCount} size="md" />

          <p className="text-sm text-zinc-400 leading-relaxed">{product.description}</p>

          {/* Specs quick */}
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(product.specs).map(([key, val]) => (
              <div key={key} className="p-2.5 bg-surface-700 rounded border border-surface-500">
                <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider">{key}</p>
                <p className="text-sm text-zinc-300 font-medium mt-0.5">{val}</p>
              </div>
            ))}
          </div>

          {/* Price */}
          <div className="p-5 bg-surface-800 rounded border border-surface-500">
            {product.originalPrice && (
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm text-zinc-500 line-through">
                  R$ {product.originalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
                {discount && (
                  <span className="text-xs font-mono bg-green-500/20 text-green-400 border border-green-500/30 px-1.5 py-0.5 rounded">
                    Economize R$ {(product.originalPrice - product.price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                )}
              </div>
            )}
            <p className="font-display text-4xl text-white">
              R$ <span className="text-brand-orange">{product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </p>
            <p className="text-sm text-zinc-500 mt-1">
              12x de R$ {(product.price / 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })} sem juros
            </p>

            <div className="mt-4 flex items-center gap-3">
              {/* Qty */}
              <div className="flex items-center gap-0.5 border border-surface-400 rounded overflow-hidden">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-9 h-10 flex items-center justify-center bg-surface-700 hover:bg-surface-600 text-zinc-400 hover:text-white transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 h-10 flex items-center justify-center font-mono text-sm text-white bg-surface-700 border-x border-surface-500">
                  {qty}
                </span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-9 h-10 flex items-center justify-center bg-surface-700 hover:bg-surface-600 text-zinc-400 hover:text-white transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Add to cart */}
              {!product.inStock ? (
                <div className="flex-1 flex items-center justify-center py-2.5 rounded border border-surface-400 bg-surface-700">
                  <span className="text-sm text-zinc-500 font-mono">ESGOTADO</span>
                </div>
              ) : (
                <Button
                  variant={added ? 'secondary' : 'primary'}
                  size="lg"
                  onClick={handleAddToCart}
                  className="flex-1"
                >
                  {added ? (
                    <><CheckCircle size={16} /> Adicionado!</>
                  ) : (
                    <><ShoppingCart size={16} /> Adicionar ao Carrinho</>
                  )}
                </Button>
              )}

              {/* Wishlist */}
              <button
                onClick={() => onToggleWishlist(product.id)}
                className={`
                  w-11 h-11 flex items-center justify-center rounded border transition-all
                  ${isWishlisted(product.id)
                    ? 'bg-red-500/10 border-red-500/30 text-red-400'
                    : 'border-surface-400 bg-surface-700 text-zinc-500 hover:border-red-500/30 hover:text-red-400'}
                `}
              >
                <Heart size={18} className={isWishlisted(product.id) ? 'fill-current' : ''} />
              </button>
            </div>
          </div>

          {/* Trust */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: <Shield size={14} />, text: 'Garantia de 1 ano' },
              { icon: <Truck size={14} />, text: 'Frete grátis acima R$ 299' },
              { icon: <RotateCcw size={14} />, text: '30 dias para troca' },
            ].map(item => (
              <div key={item.text} className="flex flex-col items-center gap-1.5 p-2.5 rounded bg-surface-700 border border-surface-500 text-center">
                <span className="text-brand-orange">{item.icon}</span>
                <span className="text-[10px] text-zinc-500 leading-tight">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div>
        <div className="flex items-center gap-1 border-b border-surface-600 mb-6">
          {(['specs', 'description', 'reviews'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                px-5 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px
                ${activeTab === tab
                  ? 'border-brand-orange text-brand-orange'
                  : 'border-transparent text-zinc-500 hover:text-zinc-300'}
              `}
            >
              {tab === 'specs' ? 'Especificações' : tab === 'description' ? 'Descrição' : 'Avaliações'}
            </button>
          ))}
        </div>

        {activeTab === 'specs' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 animate-fade-in">
            {Object.entries(product.specs).map(([key, val]) => (
              <div key={key} className="flex items-start justify-between p-3.5 bg-surface-800 rounded border border-surface-500">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">{key}</span>
                <span className="text-sm text-zinc-300 font-medium text-right ml-4">{val}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'description' && (
          <div className="max-w-2xl animate-fade-in">
            <p className="text-zinc-400 leading-relaxed">{product.description}</p>
            <p className="text-zinc-500 mt-4 text-sm leading-relaxed">
              Produto com garantia de fábrica e suporte técnico especializado. Compatível com os mais modernos sistemas e plataformas disponíveis no mercado. Indicado tanto para uso profissional quanto para entusiastas que buscam máxima performance.
            </p>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center gap-6 p-5 bg-surface-800 rounded border border-surface-500 max-w-sm">
              <div className="text-center">
                <p className="font-display text-5xl text-brand-orange">{product.rating}</p>
                <div className="flex items-center gap-0.5 justify-center mt-1">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={14} className={s <= product.rating ? 'fill-yellow-400 text-yellow-400' : 'text-zinc-600'} />
                  ))}
                </div>
                <p className="text-xs text-zinc-500 mt-1 font-mono">{product.reviewCount} avaliações</p>
              </div>
            </div>
            <p className="text-sm text-zinc-500">Sistema de avaliações em breve.</p>
          </div>
        )}
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div>
          <div className="mb-6">
            <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-1">// RELACIONADOS</p>
            <h2 className="font-display text-2xl text-white tracking-wide">PRODUTOS SIMILARES</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={isWishlisted(p.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
