import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Zap, ShoppingCart, Heart, Search, Menu, X,
  Cpu, Monitor, HardDrive, MemoryStick, CircuitBoard,
  Wind, Bolt, Box, Gamepad2, ChevronDown,
} from 'lucide-react'
import { CartDrawer } from '../ui/CartDrawer'
import { SearchModal } from '../ui/SearchModal'
import { CartItem } from '../../types'
import { categories } from '../../data/products'

const categoryIcons: Record<string, React.ReactNode> = {
  gpu: <Monitor size={15} />,
  cpu: <Cpu size={15} />,
  memory: <MemoryStick size={15} />,
  storage: <HardDrive size={15} />,
  motherboard: <CircuitBoard size={15} />,
  cooler: <Wind size={15} />,
  psu: <Bolt size={15} />,
  case: <Box size={15} />,
  peripherals: <Gamepad2 size={15} />,
}

interface NavbarProps {
  cartItems: CartItem[]
  cartCount: number
  cartTotal: number
  wishlistCount: number
  onUpdateCartQuantity: (id: number, qty: number) => void
  onRemoveFromCart: (id: number) => void
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItems,
  cartCount,
  cartTotal,
  wishlistCount,
  onUpdateCartQuantity,
  onRemoveFromCart,
}) => {
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setMegaMenuOpen(false)
  }, [location])

  // Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <>
      {/* Top bar */}
      <div className="bg-brand-orange text-surface-900 text-center py-2 px-4 text-xs font-mono font-medium tracking-wide hidden sm:block">
        🔥 FRETE GRÁTIS acima de R$ 299 · 12x SEM JUROS · Suporte 24/7
      </div>

      {/* Main navbar */}
      <header
        className={`
          sticky top-0 z-30 transition-all duration-300
          ${scrolled
            ? 'bg-surface-900/95 backdrop-blur-md border-b border-surface-500 shadow-card'
            : 'bg-surface-900 border-b border-surface-600'}
        `}
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0 group">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-brand-orange rounded rotate-45 group-hover:rotate-[55deg] transition-transform duration-300" />
              <Zap size={16} className="relative z-10 text-white" fill="white" />
            </div>
            <div className="leading-none">
              <span className="font-display text-2xl tracking-widest text-white group-hover:text-brand-orange transition-colors">
                NEXUS
              </span>
              <span className="block text-[8px] font-mono text-zinc-500 tracking-[0.3em] uppercase">
                Hardware Store
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 ml-2">
            {/* Mega Menu trigger */}
            <div
              className="relative"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <button
                className={`
                  flex items-center gap-1.5 px-3 py-2 rounded
                  text-sm font-medium transition-colors
                  ${megaMenuOpen ? 'text-brand-orange bg-surface-700' : 'text-zinc-300 hover:text-white hover:bg-surface-700'}
                `}
              >
                Produtos <ChevronDown size={14} className={`transition-transform ${megaMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega Menu */}
              {megaMenuOpen && (
                <div className="absolute top-full left-0 w-[520px] bg-surface-800 border border-surface-400 rounded shadow-card mt-1 p-4 grid grid-cols-3 gap-2 animate-fade-in">
                  {categories.map(cat => (
                    <Link
                      key={cat.id}
                      to={`/catalogo?categoria=${cat.id}`}
                      className="flex items-center gap-2.5 p-2.5 rounded hover:bg-surface-700 hover:border-brand-orange/30 border border-transparent transition-all group"
                    >
                      <span className="text-brand-orange group-hover:scale-110 transition-transform">
                        {categoryIcons[cat.id]}
                      </span>
                      <div>
                        <p className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">{cat.name}</p>
                        <p className="text-[10px] text-zinc-600 font-mono">{cat.count} itens</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/catalogo" className="px-3 py-2 rounded text-sm text-zinc-300 hover:text-white hover:bg-surface-700 transition-colors">
              Catálogo
            </Link>
            <Link to="/ofertas" className="px-3 py-2 rounded text-sm text-zinc-300 hover:text-white hover:bg-surface-700 transition-colors flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-pulse" />
              Ofertas
            </Link>
            <Link to="/montador" className="px-3 py-2 rounded text-sm text-zinc-300 hover:text-white hover:bg-surface-700 transition-colors">
              Monte seu PC
            </Link>
          </nav>

          {/* Right actions */}
          <div className="ml-auto flex items-center gap-2">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded bg-surface-700 border border-surface-500 hover:border-brand-orange/40 text-zinc-500 hover:text-zinc-300 transition-all text-sm group"
            >
              <Search size={15} />
              <span className="hidden lg:block text-xs">Buscar</span>
              <kbd className="hidden lg:block text-[10px] font-mono px-1.5 py-0.5 bg-surface-600 rounded border border-surface-400 text-zinc-600 group-hover:border-brand-orange/30 transition-colors">
                ⌘K
              </kbd>
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2.5 rounded hover:bg-surface-700 text-zinc-400 hover:text-white transition-colors"
            >
              <Heart size={18} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-mono rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 px-3 py-2 rounded bg-brand-orange/10 border border-brand-orange/30 hover:bg-brand-orange/20 hover:border-brand-orange/60 text-brand-orange transition-all"
            >
              <ShoppingCart size={16} />
              <span className="hidden sm:block text-xs font-medium">
                {cartCount > 0
                  ? `R$ ${cartTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
                  : 'Carrinho'}
              </span>
              {cartCount > 0 && (
                <span className="w-5 h-5 bg-brand-orange text-white text-[9px] font-mono rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded hover:bg-surface-700 text-zinc-400 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-surface-600 bg-surface-800 p-4 space-y-1 animate-slide-up">
            <Link to="/catalogo" className="flex items-center gap-2 px-3 py-2.5 rounded text-sm text-zinc-300 hover:text-white hover:bg-surface-700 transition-colors">
              Catálogo Completo
            </Link>
            <Link to="/ofertas" className="flex items-center gap-2 px-3 py-2.5 rounded text-sm text-zinc-300 hover:text-white hover:bg-surface-700 transition-colors">
              🔥 Ofertas
            </Link>
            <Link to="/montador" className="flex items-center gap-2 px-3 py-2.5 rounded text-sm text-zinc-300 hover:text-white hover:bg-surface-700 transition-colors">
              Monte seu PC
            </Link>
            <div className="pt-2 border-t border-surface-600">
              <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest px-3 mb-2">Categorias</p>
              <div className="grid grid-cols-2 gap-1">
                {categories.map(cat => (
                  <Link
                    key={cat.id}
                    to={`/catalogo?categoria=${cat.id}`}
                    className="flex items-center gap-2 px-3 py-2 rounded text-xs text-zinc-400 hover:text-white hover:bg-surface-700 transition-colors"
                  >
                    <span className="text-brand-orange">{categoryIcons[cat.id]}</span>
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        total={cartTotal}
        onUpdateQuantity={onUpdateCartQuantity}
        onRemove={onRemoveFromCart}
      />

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
