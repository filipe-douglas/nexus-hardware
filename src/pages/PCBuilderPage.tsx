import React, { useState } from 'react'
import { Cpu, Monitor, HardDrive, MemoryStick, CircuitBoard, Wind, Bolt, Box, Plus, X, Zap, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { Product } from '../types'
import { Button } from '../components/ui/Button'

const SLOTS = [
  { id: 'cpu', label: 'Processador', icon: <Cpu size={20} />, category: 'cpu' },
  { id: 'motherboard', label: 'Placa-Mãe', icon: <CircuitBoard size={20} />, category: 'motherboard' },
  { id: 'gpu', label: 'Placa de Vídeo', icon: <Monitor size={20} />, category: 'gpu' },
  { id: 'memory', label: 'Memória RAM', icon: <MemoryStick size={20} />, category: 'memory' },
  { id: 'storage', label: 'Armazenamento', icon: <HardDrive size={20} />, category: 'storage' },
  { id: 'cooler', label: 'Cooler', icon: <Wind size={20} />, category: 'cooler' },
  { id: 'psu', label: 'Fonte', icon: <Bolt size={20} />, category: 'psu' },
  { id: 'case', label: 'Gabinete', icon: <Box size={20} />, category: 'case' },
]

interface PCBuilderPageProps {
  onAddToCart: (product: Product) => void
}

export const PCBuilderPage: React.FC<PCBuilderPageProps> = ({ onAddToCart }) => {
  const [build, setBuild] = useState<Record<string, Product | null>>({
    cpu: null, motherboard: null, gpu: null, memory: null,
    storage: null, cooler: null, psu: null, case: null,
  })
  const [activeSlot, setActiveSlot] = useState<string | null>(null)

  const total = Object.values(build).reduce((s, p) => s + (p?.price || 0), 0)
  const selectedCount = Object.values(build).filter(Boolean).length

  const selectProduct = (slotId: string, product: Product) => {
    setBuild(b => ({ ...b, [slotId]: product }))
    setActiveSlot(null)
  }

  const removeProduct = (slotId: string) => {
    setBuild(b => ({ ...b, [slotId]: null }))
  }

  const addAllToCart = () => {
    Object.values(build).forEach(p => p && onAddToCart(p))
  }

  const slot = SLOTS.find(s => s.id === activeSlot)
  const availableProducts = slot
    ? products.filter(p => p.category === slot.category && p.inStock)
    : []

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-8">
        <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-1">// CONFIGURADOR</p>
        <h1 className="font-display text-4xl text-white tracking-wide">MONTE SEU PC</h1>
        <p className="text-zinc-500 mt-2 text-sm">Selecione os componentes para montar seu PC ideal.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Build slots */}
        <div className="lg:col-span-2 space-y-3">
          {SLOTS.map(slot => {
            const selected = build[slot.id]
            return (
              <div
                key={slot.id}
                className={`
                  flex items-center gap-4 p-4 rounded border transition-all
                  ${selected
                    ? 'bg-surface-700 border-brand-orange/30'
                    : 'bg-surface-800 border-surface-500 hover:border-surface-400'}
                `}
              >
                <div className={`w-10 h-10 flex items-center justify-center rounded flex-shrink-0 ${selected ? 'bg-brand-orange/10 text-brand-orange' : 'bg-surface-600 text-zinc-600'}`}>
                  {slot.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider">{slot.label}</p>
                  {selected ? (
                    <div>
                      <p className="text-sm font-medium text-zinc-200 truncate">{selected.name}</p>
                      <p className="text-xs text-brand-orange font-mono mt-0.5">
                        R$ {selected.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm text-zinc-600">Nenhum selecionado</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {selected && (
                    <button
                      onClick={() => removeProduct(slot.id)}
                      className="p-1.5 rounded hover:bg-surface-500 text-zinc-600 hover:text-red-400 transition-colors"
                    >
                      <X size={13} />
                    </button>
                  )}
                  <button
                    onClick={() => setActiveSlot(slot.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-surface-400 text-zinc-400 hover:border-brand-orange/40 hover:text-brand-orange transition-all text-xs font-mono"
                  >
                    {selected ? 'Trocar' : <><Plus size={12} /> Adicionar</>}
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Summary */}
        <div className="space-y-4">
          <div className="bg-surface-800 rounded border border-surface-500 p-5 sticky top-24 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">Resumo</h3>
              <span className="text-[10px] font-mono text-brand-orange bg-brand-orange/10 border border-brand-orange/20 px-1.5 py-0.5 rounded">
                {selectedCount}/8 peças
              </span>
            </div>

            {/* Progress */}
            <div className="h-1.5 bg-surface-600 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-orange rounded-full transition-all duration-500"
                style={{ width: `${(selectedCount / 8) * 100}%` }}
              />
            </div>

            {/* Items */}
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {SLOTS.map(s => {
                const p = build[s.id]
                if (!p) return null
                return (
                  <div key={s.id} className="flex items-center justify-between text-xs">
                    <span className="text-zinc-500 truncate flex-1">{s.label}</span>
                    <span className="text-zinc-300 font-mono ml-2">
                      R$ {p.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )
              })}
              {selectedCount === 0 && (
                <p className="text-xs text-zinc-600 text-center py-2">Nenhum componente adicionado</p>
              )}
            </div>

            {total > 0 && (
              <div className="border-t border-surface-600 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-400">Total estimado</span>
                  <span className="font-display text-xl text-brand-orange">
                    R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            )}

            <Button
              variant="primary"
              fullWidth
              disabled={selectedCount === 0}
              onClick={addAllToCart}
            >
              <Zap size={15} />
              Adicionar Tudo ao Carrinho
            </Button>

            {selectedCount === 8 && (
              <div className="flex items-center gap-2 text-xs text-green-400">
                <CheckCircle size={12} />
                Configuração completa!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product picker modal */}
      {activeSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setActiveSlot(null)} className="absolute inset-0 bg-surface-900/90 backdrop-blur-sm" />
          <div className="relative w-full max-w-2xl bg-surface-800 border border-surface-400 rounded shadow-card animate-slide-up overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-surface-600">
              <div>
                <p className="text-[10px] font-mono text-brand-orange uppercase tracking-widest">Selecionar</p>
                <h3 className="font-display text-xl text-white">{slot?.label.toUpperCase()}</h3>
              </div>
              <button onClick={() => setActiveSlot(null)} className="p-2 rounded hover:bg-surface-700 text-zinc-500 hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>
            <div className="overflow-y-auto max-h-[60vh] p-4 space-y-2">
              {availableProducts.map(product => (
                <button
                  key={product.id}
                  onClick={() => selectProduct(activeSlot, product)}
                  className={`
                    w-full flex items-center gap-4 p-3.5 rounded border text-left transition-all
                    ${build[activeSlot]?.id === product.id
                      ? 'border-brand-orange/50 bg-brand-orange/10'
                      : 'border-surface-500 hover:border-brand-orange/30 hover:bg-surface-700'}
                  `}
                >
                  <div className="w-14 h-14 rounded overflow-hidden bg-surface-600 flex-shrink-0">
                    <img src={product.image} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-mono text-brand-orange">{product.brand}</p>
                    <p className="text-sm text-zinc-300 font-medium truncate">{product.name}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {Object.values(product.specs).slice(0, 2).join(' · ')}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-display text-lg text-brand-orange">
                      R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    {build[activeSlot]?.id === product.id && (
                      <CheckCircle size={13} className="text-brand-orange ml-auto mt-1" />
                    )}
                  </div>
                </button>
              ))}
              {availableProducts.length === 0 && (
                <div className="py-10 text-center text-zinc-500 text-sm">
                  Nenhum produto disponível nesta categoria.{' '}
                  <Link to={`/catalogo?categoria=${slot?.category}`} onClick={() => setActiveSlot(null)} className="text-brand-orange hover:underline">
                    Ver catálogo
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
