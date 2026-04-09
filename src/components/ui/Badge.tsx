import React from 'react'

type BadgeVariant = 'new' | 'sale' | 'hot' | 'bestseller' | 'outofstock'

interface BadgeProps {
  variant: BadgeVariant
  className?: string
}

const variants: Record<BadgeVariant, { label: string; classes: string }> = {
  new: {
    label: 'NOVO',
    classes: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  },
  sale: {
    label: 'OFERTA',
    classes: 'bg-green-500/20 text-green-400 border border-green-500/30',
  },
  hot: {
    label: '🔥 HOT',
    classes: 'bg-brand-orange/20 text-brand-orange border border-brand-orange/30',
  },
  bestseller: {
    label: 'TOP VENDA',
    classes: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  },
  outofstock: {
    label: 'ESGOTADO',
    classes: 'bg-zinc-700/50 text-zinc-500 border border-zinc-600/30',
  },
}

export const Badge: React.FC<BadgeProps> = ({ variant, className = '' }) => {
  const { label, classes } = variants[variant]
  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5 rounded
        font-mono text-[10px] font-medium tracking-wider
        ${classes} ${className}
      `}
    >
      {label}
    </span>
  )
}
