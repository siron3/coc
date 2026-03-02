import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  loading?: boolean
}

const variants = {
  primary: 'bg-cthulhu-gold text-cthulhu-dark hover:bg-yellow-600 border border-cthulhu-gold',
  secondary: 'bg-cthulhu-brown text-cthulhu-parchment hover:bg-opacity-80 border border-cthulhu-gold',
  danger: 'bg-cthulhu-red text-white hover:bg-red-800 border border-red-700',
  ghost: 'bg-transparent text-cthulhu-gold hover:bg-cthulhu-brown border border-cthulhu-gold',
}

const sizes = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

export function Button({ variant = 'primary', size = 'md', children, loading, disabled, className = '', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`
        ${variants[variant]} ${sizes[size]}
        font-serif rounded transition-colors duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center gap-2 justify-center
        ${className}
      `}
    >
      {loading && (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  )
}
