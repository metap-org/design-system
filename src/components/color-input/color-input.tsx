import * as React from 'react'
import { cn } from '../../lib/utils'

export interface ColorInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'defaultValue' | 'onChange'
> {
  /** `#rrggbb`, as the browser takes no other form. */
  value: string
  /** Called for each color while somebody still chooses. */
  onValueChange: (value: string) => void
  /** A color has no text, so it needs a name for screen readers. */
  'aria-label': string
  density?: 'default' | 'compact'
}

/** A field with a color, which opens the picker of the browser. */
export const ColorInput = React.forwardRef<HTMLInputElement, ColorInputProps>(
  ({ value, onValueChange, density = 'default', className, ...props }, ref) => (
    <input
      ref={ref}
      type="color"
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
      className={cn(
        'w-11 shrink-0 cursor-pointer rounded-md border border-input bg-background',
        'focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/30',
        'disabled:cursor-not-allowed disabled:opacity-50',
        density === 'compact' ? 'h-8 p-0.5' : 'h-9 p-1',
        className
      )}
      {...props}
    />
  )
)
ColorInput.displayName = 'ColorInput'
