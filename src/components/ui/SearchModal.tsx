import React, { useState, useEffect, useRef } from 'react'
import { Search, X, ArrowRight, Zap } from 'lucide-react'
import { products } from '../../data/products'
import { useNavigate } from 'react-router-dom'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

const POPULAR = ['RTX 4090', 'Ryzen 9 7950X', 'DDR5', 'NVMe PCIe 4.0', 'Watercooler 360mm']

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const results = query.trim().length >= 2
    ? products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : []

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    } else {
      setQuery('')
    }
  }, [isOpen])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const handleSelect = (id: number) => {
    onClose()
    navigate(`/produto/${id}`)
  }

  const handleSearch = () => {
    if (!query.trim()) return
    onClose()
    navigate(`/catalogo?q=${encodeURIComponent(query.trim())}`)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-surface-900/90 backdrop-blur-md"
      />

      {/* Modal */}
      <div className="relative w-full max-w-xl bg-surface-800 border border-surface-400 rounded shadow-card animate-slide-up overflow-hidden">
        {/* Input */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-surface-500">
          <Search size={18} className="text-brand-orange flex-shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            placeholder="Buscar produtos, marcas, categorias..."
            className="flex-1 bg-transparent text-white placeholder-zinc-600 text-sm focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-zinc-600 hover:text-zinc-400 transition-colors">
              <X size={16} />
            </button>
          )}
          <button onClick={onClose} className="text-zinc-600 hover:text-zinc-400 transition-colors ml-1">
            <kbd className="text-[10px] font-mono px-1.5 py-0.5 bg-surface-600 rounded border border-surface-400">ESC</kbd>
          </button>
        </div>

        {/* Results */}
        {results.length > 0 ? (
          <div className="py-2">
            {results.map(product => (
              <button
                key={product.id}
                onClick={() => handleSelect(product.id)}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-surface-700 transition-colors group text-left"
              >
                <div className="w-10 h-10 rounded overflow-hidden bg-surface-600 flex-shrink-0">
                  <img src={product.image} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-mono text-brand-orange">{product.brand}</p>
                  <p className="text-sm text-zinc-300 truncate group-hover:text-white transition-colors">{product.name}</p>
                </div>
                <span className="text-sm font-display text-brand-orange flex-shrink-0">
                  R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
                <ArrowRight size={14} className="text-zinc-600 group-hover:text-brand-orange transition-colors" />
              </button>
            ))}
            <div className="px-4 py-2 border-t border-surface-600">
              <button
                onClick={handleSearch}
                className="text-xs text-brand-orange hover:text-brand-orange-glow font-mono flex items-center gap-1 transition-colors"
              >
                Ver todos os resultados para "{query}" <ArrowRight size={12} />
              </button>
            </div>
          </div>
        ) : query.length >= 2 ? (
          <div className="px-4 py-8 text-center">
            <p className="text-zinc-500 text-sm">Nenhum resultado para "<span className="text-zinc-300">{query}</span>"</p>
          </div>
        ) : (
          <div className="p-4">
            <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Zap size={10} /> Pesquisas populares
            </p>
            <div className="flex flex-wrap gap-2">
              {POPULAR.map(term => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="text-xs px-3 py-1.5 rounded bg-surface-600 border border-surface-400 text-zinc-400 hover:border-brand-orange/40 hover:text-brand-orange transition-all font-mono"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
