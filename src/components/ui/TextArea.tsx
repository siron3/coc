import type { TextareaHTMLAttributes } from 'react'
import { forwardRef } from 'react'

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const inputId = id ?? label
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-sm font-serif text-cthulhu-gold">
            {label}
          </label>
        )}
        <textarea
          {...props}
          id={inputId}
          ref={ref}
          className={`
            w-full bg-cthulhu-dark border border-cthulhu-brown rounded px-3 py-2
            text-cthulhu-parchment placeholder-gray-500
            focus:outline-none focus:border-cthulhu-gold resize-y min-h-[80px]
            ${error ? 'border-red-500' : ''}
            ${className}
          `}
        />
        {error && <p className="text-red-400 text-xs">{error}</p>}
      </div>
    )
  }
)
TextArea.displayName = 'TextArea'
