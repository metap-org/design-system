import * as React from 'react'
import { cn } from '../../lib/utils'

export interface SliderProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'defaultValue' | 'onChange'
> {
  /** Shown above. Without it, give an `aria-label`. */
  label?: string
  value: number
  onValueChange: (value: number) => void
}

/** A number that is chosen by its place in a range. `min`, `max` and `step` are those of the browser. */
export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ label, value, onValueChange, className, id, ...props }, ref) => {
    const generatedId = React.useId()
    const inputId = id ?? generatedId
    const range = (
      <input
        ref={ref}
        id={inputId}
        type="range"
        value={value}
        onChange={(event) => onValueChange(Number(event.target.value))}
        className={cn(
          'm-0 w-full cursor-pointer rounded-full accent-primary',
          'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/30',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    )
    if (!label) return range
    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          {label}
        </label>
        {range}
      </div>
    )
  }
)
Slider.displayName = 'Slider'
