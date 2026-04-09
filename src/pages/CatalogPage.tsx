import React, { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  SlidersHorizontal, LayoutGrid, List, ChevronDown,
  Search, X,
} from 'lucide-react'
import { products } from '../data/products'
import { FilterState, Product, SortOption } from '../types'
import { ProductCard } from '../components/ui/ProductCard'
import { FilterSidebar } from '../components/ui/FilterSidebar'
import { Pagination } from '../components/ui/Pagination'

const ITEMS_PER_PAGE = 12

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevância' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'rating', label: 'Melhor avaliados' },
  { value: 'newest', label: 'Mais recentes' },
]

interface CatalogPageProps {
  onAddToCart: (product: Product) => void
  onToggleWishlist: (id: number) => void
  isWishlisted: (id: number) => boolean
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)
  const [page, setPage] = useState(1)

  const initialCategory = searchParams.get('categoria') || 'all'
  const initialQuery = searchParams.get('q') || ''
  const initialSort = (searchParams.get('sort') as SortOption) || 'relevance'

  const [filters, setFilters] = useState<FilterState>({
    category: initialCategory,
    subcategory: '',
    priceMin: 0,
    priceMax: 15000,
    brands: [],
    inStockOnly: false,
    sortBy: initialSort,
  })

  const [searchQuery, setSearchQuery] = useState(initialQuery)

  // Sync URL params
  useEffect(() => {
    const cat = searchParams.get('categoria')
    const q = searchParams.get('q')
    if (cat) setFilters(f => ({ ...f, category: cat }))
    if (q) setSearchQuery(q)
  }, [searchParams])

  // Reset page on filter change
  useEffect(() => { setPage(1) }, [filters, searchQuery])

  const filtered = useMemo(() => {
    let list = [...products]

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      )
    }

    if (filters.category !== 'all') {
      list = list.filter(p => p.category === filters.category)
    }

    if (filters.subcategory) {
      list = list.filter(p => p.subcategory === filters.subcategory)
    }

    if (filters.brands.length > 0) {
      list = list.filter(p => filters.brands.includes(p.brand))
    }

    list = list.filter(
      p => p.price >= filters.priceMin && p.price <= filters.priceMax
    )

    if (filters.inStockOnly) {
      list = list.filter(p => p.inStock)
    }

    switch (filters.sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        list.sort((a, b) => b.id - a.id)
        break
    }

    return list
  }, [filters, searchQuery])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const currentSortLabel = SORT_OPTIONS.find(o => o.value === filters.sortBy)?.label

  const clearSearch = () => {
    setSearchQuery('')
    setSearchParams(prev => { prev.delete('q'); return prev })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page header */}
      <div className="mb-6">
        <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-1">
          // CATÁLOGO
        </p>
        <h1 className="font-display text-3xl text-white tracking-wide">
          {filters.category === 'all'
            ? 'TODOS OS PRODUTOS'
            : products.find(p => p.category === filters.category)?.category.toUpperCase() || 'PRODUTOS'}
        </h1>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-64 flex-shrink-0 hidden lg:block">
          <FilterSidebar
            filters={filters}
            onFilterChange={setFilters}
            totalResults={filtered.length}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
        </div>

        {/* Mobile sidebar */}
        <div className="lg:hidden">
          <FilterSidebar
            filters={filters}
            onFilterChange={setFilters}
            totalResults={filtered.length}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-3 p-3 bg-surface-800 border border-surface-500 rounded">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden flex items-center gap-2 px-3 py-1.5 rounded border border-surface-400 text-zinc-400 hover:text-white hover:border-brand-orange/40 transition-all text-sm"
            >
              <SlidersHorizontal size={14} /> Filtros
            </button>

            {/* Search in catalog */}
            <div className="flex items-center gap-2 flex-1 min-w-[140px] max-w-xs bg-surface-700 border border-surface-400 rounded px-3 py-1.5 focus-within:border-brand-orange/50 transition-colors">
              <Search size={13} className="text-zinc-600 flex-shrink-0" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Buscar..."
                className="flex-1 bg-transparent text-sm text-zinc-300 placeholder-zinc-600 focus:outline-none min-w-0"
              />
              {searchQuery && (
                <button onClick={clearSearch} className="text-zinc-600 hover:text-zinc-400 transition-colors">
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Results */}
            <span className="text-xs text-zinc-500 font-mono hidden sm:block">
              <span className="text-zinc-300">{filtered.length}</span> produtos
            </span>

            <div className="ml-auto flex items-center gap-2">
              {/* Sort */}
              <div className="relative">
                <button
                  onClick={() => setSortOpen(!sortOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded border border-surface-400 text-zinc-400 hover:text-white hover:border-brand-orange/40 transition-all text-sm"
                >
                  <span className="hidden sm:block">{currentSortLabel}</span>
                  <span className="sm:hidden">Ordenar</span>
                  <ChevronDown size={13} className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-full mt-1 w-44 bg-surface-800 border border-surface-400 rounded shadow-card z-10 py-1 animate-fade-in">
                    {SORT_OPTIONS.map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setFilters(f => ({ ...f, sortBy: opt.value }))
                          setSortOpen(false)
                        }}
                        className={`
                          w-full text-left px-3 py-2 text-sm transition-colors
                          ${filters.sortBy === opt.value
                            ? 'text-brand-orange bg-brand-orange/10'
                            : 'text-zinc-400 hover:text-white hover:bg-surface-700'}
                        `}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* View mode */}
              <div className="flex items-center border border-surface-400 rounded overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 transition-colors ${viewMode === 'grid' ? 'bg-brand-orange/20 text-brand-orange' : 'text-zinc-600 hover:text-zinc-400 hover:bg-surface-700'}`}
                >
                  <LayoutGrid size={15} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 transition-colors ${viewMode === 'list' ? 'bg-brand-orange/20 text-brand-orange' : 'text-zinc-600 hover:text-zinc-400 hover:bg-surface-700'}`}
                >
                  <List size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Active filters chips */}
          {(filters.brands.length > 0 || filters.inStockOnly || searchQuery) && (
            <div className="flex flex-wrap gap-2">
              {searchQuery && (
                <span className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-surface-700 border border-surface-500 text-zinc-400">
                  Busca: "{searchQuery}"
                  <button onClick={clearSearch} className="hover:text-brand-orange transition-colors">
                    <X size={11} />
                  </button>
                </span>
              )}
              {filters.brands.map(b => (
                <span key={b} className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-surface-700 border border-surface-500 text-zinc-400">
                  {b}
                  <button onClick={() => setFilters(f => ({ ...f, brands: f.brands.filter(x => x !== b) }))} className="hover:text-brand-orange transition-colors">
                    <X size={11} />
                  </button>
                </span>
              ))}
              {filters.inStockOnly && (
                <span className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-surface-700 border border-surface-500 text-zinc-400">
                  Em estoque
                  <button onClick={() => setFilters(f => ({ ...f, inStockOnly: false }))} className="hover:text-brand-orange transition-colors">
                    <X size={11} />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Products */}
          {paginated.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="text-4xl mb-3">🔍</p>
              <p className="text-zinc-400 font-medium">Nenhum produto encontrado</p>
              <p className="text-xs text-zinc-600 mt-1">Tente ajustar seus filtros</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {paginated.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={isWishlisted(product.id)}
                  viewMode="grid"
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {paginated.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={isWishlisted(product.id)}
                  viewMode="list"
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-surface-600">
              <span className="text-xs text-zinc-500 font-mono">
                Exibindo {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, filtered.length)} de {filtered.length} produtos
              </span>
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={p => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
