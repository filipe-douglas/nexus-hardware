import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import { products } from '../data/products'
import { Product } from '../types'
import { ProductCard } from '../components/ui/ProductCard'
import { Button } from '../components/ui/Button'

interface WishlistPageProps {
  wishlist: number[]
  onAddToCart: (product: Product) => void
  onToggleWishlist: (id: number) => void
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  wishlist, onAddToCart, onToggleWishlist,
}) => {
  const wishlistProducts = products.filter(p => wishlist.includes(p.id))

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-1">// SEUS FAVORITOS</p>
        <h1 className="font-display text-3xl text-white tracking-wide flex items-center gap-3">
          LISTA DE DESEJOS
          <span className="text-lg text-zinc-500 font-mono">({wishlist.length})</span>
        </h1>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 rounded-full bg-surface-700 flex items-center justify-center mb-4">
            <Heart size={28} className="text-zinc-600" />
          </div>
          <p className="text-zinc-400 font-medium text-lg mb-2">Sua wishlist está vazia</p>
          <p className="text-zinc-600 text-sm mb-6">Adicione produtos clicando no ícone de coração</p>
          <Link to="/catalogo">
            <Button variant="outline">Explorar Catálogo</Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="flex justify-end mb-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => wishlistProducts.forEach(p => p.inStock && onAddToCart(p))}
            >
              <ShoppingCart size={14} />
              Adicionar tudo ao carrinho
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {wishlistProducts.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={true}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
