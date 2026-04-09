import React from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { CartItem } from '../../types'

interface LayoutProps {
  children: React.ReactNode
  cartItems: CartItem[]
  cartCount: number
  cartTotal: number
  wishlistCount: number
  onUpdateCartQuantity: (id: number, qty: number) => void
  onRemoveFromCart: (id: number) => void
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  cartItems,
  cartCount,
  cartTotal,
  wishlistCount,
  onUpdateCartQuantity,
  onRemoveFromCart,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-surface-900">
      <div className="noise-overlay" />
      <Navbar
        cartItems={cartItems}
        cartCount={cartCount}
        cartTotal={cartTotal}
        wishlistCount={wishlistCount}
        onUpdateCartQuantity={onUpdateCartQuantity}
        onRemoveFromCart={onRemoveFromCart}
      />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
