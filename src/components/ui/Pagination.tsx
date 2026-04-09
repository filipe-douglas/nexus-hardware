import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const getPages = () => {
    const pages: (number | '...')[] = []
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }
    pages.push(1)
    if (currentPage > 3) pages.push('...')
    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(totalPages - 1, currentPage + 1);
      i++
    ) {
      pages.push(i)
    }
    if (currentPage < totalPages - 2) pages.push('...')
    pages.push(totalPages)
    return pages
  }

  const pages = getPages()

  const baseBtn = `
    h-9 min-w-[36px] px-2 flex items-center justify-center
    font-mono text-sm rounded transition-all duration-200
    clip-corner
  `

  return (
    <div className="flex items-center gap-1">
      {/* Prev */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${baseBtn} border border-surface-400 text-zinc-400
          hover:border-brand-orange/40 hover:text-brand-orange
          disabled:opacity-30 disabled:cursor-not-allowed`}
        aria-label="Página anterior"
      >
        <ChevronLeft size={16} />
      </button>

      {/* Pages */}
      {pages.map((page, idx) =>
        page === '...' ? (
          <span
            key={`ellipsis-${idx}`}
            className="h-9 w-9 flex items-center justify-center text-zinc-600 text-sm"
          >
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page as number)}
            className={`
              ${baseBtn}
              ${
                currentPage === page
                  ? 'bg-brand-orange text-white shadow-orange-sm border border-brand-orange'
                  : 'border border-surface-400 text-zinc-400 hover:border-brand-orange/40 hover:text-white'
              }
            `}
          >
            {page}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${baseBtn} border border-surface-400 text-zinc-400
          hover:border-brand-orange/40 hover:text-brand-orange
          disabled:opacity-30 disabled:cursor-not-allowed`}
        aria-label="Próxima página"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  )
}
