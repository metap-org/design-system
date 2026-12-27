import * as React from 'react'
import { cn } from '../../lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  startAdornment?: React.ReactNode
  /** Text or an icon at the right. A button in it can be pressed. */
  endAdornment?: React.ReactNode
  /** `compact` is 32 pixels high, for panels and tables. */
  density?: 'default' | 'compact'
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      startAdornment,
      endAdornment,
      density = 'default',
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const inputId = id ?? generatedId
    const descId = `${inputId}-desc`

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-foreground">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {startAdornment && (
            <span className="pointer-events-none absolute left-sm flex items-center text-muted-foreground">
              {startAdornment}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || helperText ? descId : undefined}
            className={cn(
              'flex h-9 w-full rounded-md border border-input bg-background py-1.5 text-sm max-sm:text-base text-foreground',
              'placeholder:text-muted-foreground',
              'shadow-xs transition-[border-color,box-shadow] duration-150 hover:border-muted-foreground/40',
              'focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/30',
              'disabled:cursor-not-allowed disabled:opacity-50',
              startAdornment ? 'pl-9' : density === 'compact' ? 'pl-2' : 'pl-sm',
              endAdornment ? 'pr-9' : density === 'compact' ? 'pr-2' : 'pr-sm',
              density === 'compact' && 'h-8 py-1',
              error &&
                'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/30',
              className
            )}
            {...props}
          />
          {endAdornment && (
            <span className="pointer-events-none absolute right-sm flex items-center text-muted-foreground [&_button]:pointer-events-auto">
              {endAdornment}
            </span>
          )}
        </div>
        {error && (
          <p id={descId} role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={descId} className="text-sm text-muted-foreground">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)
Input.displayName = 'Input'
