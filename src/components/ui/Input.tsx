import type { InputHTMLAttributes } from 'react'
import { forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  unit?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, unit, className = '', id, ...props }, ref) => {
    const inputId = id ?? label
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-sm font-serif text-cthulhu-gold">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            {...props}
            id={inputId}
            ref={ref}
            className={`
              w-full bg-cthulhu-dark border border-cthulhu-brown rounded px-3 py-2
              text-cthulhu-parchment placeholder-gray-500
              focus:outline-none focus:border-cthulhu-gold
              ${error ? 'border-red-500' : ''}
              ${unit ? 'pr-10' : ''}
              ${className}
            `}
          />
          {unit && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              {unit}
            </span>
          )}
        </div>
        {error && <p className="text-red-400 text-xs">{error}</p>}
      </div>
    )
  }
)
Input.displayName = 'Input'
