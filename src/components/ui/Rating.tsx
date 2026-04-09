import React from 'react'
import { Star } from 'lucide-react'

interface RatingProps {
  value: number
  count?: number
  size?: 'sm' | 'md'
  showCount?: boolean
}

export const Rating: React.FC<RatingProps> = ({
  value,
  count,
  size = 'sm',
  showCount = true,
}) => {
  const starSize = size === 'sm' ? 12 : 15

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(star => (
          <Star
            key={star}
            size={starSize}
            className={
              star <= Math.floor(value)
                ? 'fill-yellow-400 text-yellow-400'
                : star - 0.5 <= value
                ? 'fill-yellow-400/50 text-yellow-400/50'
                : 'fill-transparent text-zinc-600'
            }
          />
        ))}
      </div>
      <span className="font-mono text-[11px] text-yellow-400">{value.toFixed(1)}</span>
      {showCount && count !== undefined && (
        <span className="text-xs text-zinc-500">({count.toLocaleString('pt-BR')})</span>
      )}
    </div>
  )
}
