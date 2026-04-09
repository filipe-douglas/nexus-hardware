import React from 'react'
import { X, ShoppingCart, Trash2, Plus, Minus, ArrowRight, Package } from 'lucide-react'
import { CartItem } from '../../types'
import { Button } from './Button'
import { useNavigate } from 'react-router-dom'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  total: number
  onUpdateQuantity: (id: number, qty: number) => void
  onRemove: (id: number) => void
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  total,
  onUpdateQuantity,
  onRemove,
}) => {
  const navigate = useNavigate()

  const handleCheckout = () => {
    onClose()
    navigate('/checkout')
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`
          fixed inset-0 bg-surface-900/80 backdrop-blur-sm z-40
          transition-opacity duration-300
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
      />

      {/* Drawer */}
      <div
        className={`
          fixed right-0 top-0 h-full w-full max-w-sm
          bg-surface-800 border-l border-surface-500
          z-50 flex flex-col
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-surface-500">
          <div className="flex items-center gap-2">
            <ShoppingCart size={18} className="text-brand-orange" />
            <h2 className="font-display text-xl tracking-wide text-white">
              CARRINHO
            </h2>
            <span className="font-mono text-xs px-2 py-0.5 bg-brand-orange/20 text-brand-orange rounded border border-brand-orange/30">
              {items.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-surface-600 text-zinc-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 px-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-16 h-16 rounded-full bg-surface-600 flex items-center justify-center">
                <Package size={28} className="text-zinc-600" />
              </div>
              <div>
                <p className="text-zinc-400 font-medium">Carrinho vazio</p>
                <p className="text-xs text-zinc-600 mt-1">Adicione produtos para continuar</p>
              </div>
              <Button variant="outline" size="sm" onClick={onClose}>
                Continuar Comprando
              </Button>
            </div>
          ) : (
            items.map(item => (
              <div
                key={item.product.id}
                className="flex gap-3 p-3 bg-surface-700 rounded border border-surface-500 group"
              >
                {/* Thumb */}
                <div className="w-16 h-16 flex-shrink-0 rounded overflow-hidden bg-surface-600">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-mono text-brand-orange">{item.product.brand}</p>
                  <p className="text-xs text-zinc-300 leading-tight line-clamp-2 mt-0.5">
                    {item.product.name}
                  </p>
                  <p className="text-sm font-display text-brand-orange mt-1">
                    R$ {item.product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>

                {/* Qty + Remove */}
                <div className="flex flex-col items-end justify-between gap-2">
                  <button
                    onClick={() => onRemove(item.product.id)}
                    className="p-1 rounded text-zinc-600 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                      className="w-6 h-6 flex items-center justify-center rounded bg-surface-600 hover:bg-surface-500 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="w-6 text-center font-mono text-xs text-white">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="w-6 h-6 flex items-center justify-center rounded bg-surface-600 hover:bg-surface-500 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Plus size={11} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-surface-500 p-5 space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-zinc-500">
                <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} itens)</span>
                <span>R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-xs text-green-400">
                <span>Frete estimado</span>
                <span>Grátis acima R$ 299</span>
              </div>
              <div className="flex justify-between text-sm font-medium text-white pt-1.5 border-t border-surface-500">
                <span>Total</span>
                <span className="text-brand-orange font-display text-lg">
                  R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <Button variant="primary" size="lg" fullWidth onClick={handleCheckout}>
              Finalizar Compra <ArrowRight size={16} />
            </Button>
            <Button variant="ghost" size="sm" fullWidth onClick={onClose}>
              Continuar Comprando
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
