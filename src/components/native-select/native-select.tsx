import * as React from 'react'
import { cn } from '../../lib/utils'

export type NativeSelectOption<T extends string = string> = {
  value: T
  label: string
  disabled?: boolean
}

export interface NativeSelectProps<T extends string = string> extends Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  'value' | 'defaultValue' | 'onChange' | 'multiple' | 'children'
> {
  /** Empty when nothing is chosen, which then shows `placeholder`. */
  value: T | ''
  options: NativeSelectOption<T>[]
  onValueChange: (value: T) => void
  placeholder?: string
  density?: 'default' | 'compact'
}

/**
 * The select of the browser. `Select` looks better and is the usual choice in a form. This one is for toolbars and
 * panels with many of them, since it mounts nothing until it is opened, and phones show their own list.
 */
export function NativeSelect<T extends string = string>({
  value,
  options,
  onValueChange,
  placeholder,
  density = 'default',
  className,
  ...props
}: NativeSelectProps<T>) {
  return (
    <select
      value={value}
      onChange={(event) => onValueChange(event.target.value as T)}
      className={cn(
        'w-full min-w-0 rounded-md border border-input bg-background text-sm max-sm:text-base text-foreground',
        'focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/30',
        'disabled:cursor-not-allowed disabled:opacity-50',
        density === 'compact' ? 'h-8 px-2' : 'h-9 px-sm',
        className
      )}
      {...props}
    >
      {placeholder !== undefined && (
        <option value="" disabled={value !== ''}>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
