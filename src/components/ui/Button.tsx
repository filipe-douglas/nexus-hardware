import React from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  fullWidth?: boolean
  children: React.ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: `
    bg-brand-orange text-white
    hover:bg-brand-orange-glow
    shadow-orange-sm hover:shadow-orange-md
    active:scale-[0.98]
  `,
  secondary: `
    bg-surface-500 text-zinc-300
    border border-surface-400
    hover:bg-surface-400 hover:text-white
    hover:border-brand-orange/30
  `,
  ghost: `
    bg-transparent text-zinc-400
    hover:text-white hover:bg-surface-600/50
  `,
  outline: `
    bg-transparent text-brand-orange
    border border-brand-orange/40
    hover:bg-brand-orange/10 hover:border-brand-orange
    shadow-orange-sm
  `,
  danger: `
    bg-red-500/10 text-red-400
    border border-red-500/30
    hover:bg-red-500/20 hover:border-red-500/50
  `,
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  children,
  className = '',
  disabled,
  ...props
}) => {
  return (
    <button
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        font-body font-medium tracking-wide
        rounded transition-all duration-200
        clip-corner
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : null}
      {children}
    </button>
  )
}
