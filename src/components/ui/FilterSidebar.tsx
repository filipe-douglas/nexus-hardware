import React from 'react'
import { X, ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react'
import { FilterState } from '../../types'
import { categories, brands } from '../../data/products'
import { Button } from '../ui/Button'

interface FilterSidebarProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  totalResults: number
  isOpen: boolean
  onClose: () => void
}

interface AccordionProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}

const Accordion: React.FC<AccordionProps> = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = React.useState(defaultOpen)
  return (
    <div className="border-b border-surface-600 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left group"
      >
        <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 group-hover:text-zinc-300 transition-colors">
          {title}
        </span>
        {open ? <ChevronUp size={13} className="text-zinc-600" /> : <ChevronDown size={13} className="text-zinc-600" />}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  )
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFilterChange,
  totalResults,
  isOpen,
  onClose,
}) => {
  const update = (partial: Partial<FilterState>) =>
    onFilterChange({ ...filters, ...partial })

  const toggleBrand = (brand: string) => {
    const next = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand]
    update({ brands: next })
  }

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.brands.length > 0 ||
    filters.priceMin > 0 ||
    filters.priceMax < 15000 ||
    filters.inStockOnly

  const clearAll = () =>
    onFilterChange({
      category: 'all',
      subcategory: '',
      priceMin: 0,
      priceMax: 15000,
      brands: [],
      inStockOnly: false,
      sortBy: 'relevance',
    })

  const content = (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-surface-600">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-brand-orange" />
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-300">Filtros</span>
          {hasActiveFilters && (
            <span className="text-[9px] font-mono px-1.5 py-0.5 bg-brand-orange/20 text-brand-orange rounded border border-brand-orange/30">
              ATIVOS
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button onClick={clearAll} className="text-[10px] font-mono text-zinc-500 hover:text-brand-orange transition-colors">
              Limpar
            </button>
          )}
          <button onClick={onClose} className="lg:hidden p-1 rounded hover:bg-surface-600 text-zinc-500 hover:text-white transition-colors">
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex-1 overflow-y-auto px-4">
        {/* Results count */}
        <div className="py-3 border-b border-surface-600">
          <span className="text-xs text-zinc-500 font-mono">
            <span className="text-brand-orange">{totalResults}</span> produtos encontrados
          </span>
        </div>

        {/* Category */}
        <Accordion title="Categoria">
          <div className="space-y-1">
            <label className="flex items-center gap-2.5 cursor-pointer group py-1">
              <input
                type="radio"
                name="category"
                checked={filters.category === 'all'}
                onChange={() => update({ category: 'all', subcategory: '' })}
                className="accent-brand-orange"
              />
              <span className="text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors">
                Todos
              </span>
            </label>
            {categories.map(cat => (
              <label key={cat.id} className="flex items-center justify-between cursor-pointer group py-1">
                <div className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="category"
                    checked={filters.category === cat.id}
                    onChange={() => update({ category: cat.id, subcategory: '' })}
                    className="accent-brand-orange"
                  />
                  <span className="text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors">
                    {cat.name}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-zinc-600">{cat.count}</span>
              </label>
            ))}
          </div>
        </Accordion>

        {/* Price */}
        <Accordion title="Faixa de Preço">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <label className="text-[10px] font-mono text-zinc-600 block mb-1">MÍN (R$)</label>
                <input
                  type="number"
                  value={filters.priceMin}
                  onChange={e => update({ priceMin: Number(e.target.value) })}
                  className="w-full bg-surface-700 border border-surface-400 rounded text-xs px-2.5 py-1.5 text-zinc-300 focus:outline-none focus:border-brand-orange/50"
                  min={0}
                  max={filters.priceMax}
                />
              </div>
              <div className="flex-1">
                <label className="text-[10px] font-mono text-zinc-600 block mb-1">MÁX (R$)</label>
                <input
                  type="number"
                  value={filters.priceMax}
                  onChange={e => update({ priceMax: Number(e.target.value) })}
                  className="w-full bg-surface-700 border border-surface-400 rounded text-xs px-2.5 py-1.5 text-zinc-300 focus:outline-none focus:border-brand-orange/50"
                  min={filters.priceMin}
                  max={20000}
                />
              </div>
            </div>
            {/* Quick ranges */}
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Até R$ 500', min: 0, max: 500 },
                { label: 'R$ 500–2k', min: 500, max: 2000 },
                { label: 'R$ 2k–5k', min: 2000, max: 5000 },
                { label: 'Acima R$ 5k', min: 5000, max: 15000 },
              ].map(r => (
                <button
                  key={r.label}
                  onClick={() => update({ priceMin: r.min, priceMax: r.max })}
                  className={`text-[10px] font-mono px-2 py-1 rounded border transition-all ${
                    filters.priceMin === r.min && filters.priceMax === r.max
                      ? 'bg-brand-orange/20 border-brand-orange/40 text-brand-orange'
                      : 'border-surface-500 text-zinc-500 hover:border-brand-orange/30 hover:text-zinc-300'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </Accordion>

        {/* Brands */}
        <Accordion title="Marcas">
          <div className="space-y-1 max-h-48 overflow-y-auto">
            {brands.map(brand => (
              <label key={brand} className="flex items-center gap-2.5 cursor-pointer group py-1">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                  className="accent-brand-orange w-3.5 h-3.5"
                />
                <span className="text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors">
                  {brand}
                </span>
              </label>
            ))}
          </div>
        </Accordion>

        {/* In Stock */}
        <Accordion title="Disponibilidade">
          <label className="flex items-center gap-2.5 cursor-pointer group py-1">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={e => update({ inStockOnly: e.target.checked })}
              className="accent-brand-orange w-3.5 h-3.5"
            />
            <span className="text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors">
              Somente em estoque
            </span>
          </label>
        </Accordion>
      </div>

      {/* Apply button (mobile) */}
      <div className="lg:hidden p-4 border-t border-surface-600">
        <Button variant="primary" fullWidth onClick={onClose}>
          Ver {totalResults} produtos
        </Button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile overlay */}
      <div
        onClick={onClose}
        className={`
          lg:hidden fixed inset-0 bg-surface-900/80 z-30
          transition-opacity duration-300
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:relative inset-y-0 left-0 z-40 w-64
          bg-surface-800 lg:bg-transparent border-r lg:border-0 border-surface-500
          h-full lg:h-auto
          transition-transform duration-300 lg:transform-none
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          overflow-hidden
        `}
      >
        {content}
      </aside>
    </>
  )
}
