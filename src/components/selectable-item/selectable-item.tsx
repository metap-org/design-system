import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const selectableItemVariants = cva('text-left text-sm transition-colors', {
  variants: {
    // `row`: one line of a list the person picks from (a master list beside a detail pane).
    // `card`: one of a few options shown side by side (a preset to apply).
    variant: {
      row: 'flex w-full flex-col items-start gap-0.5 px-3 py-2 hover:bg-muted/40',
      card: 'rounded-lg border p-3 hover:border-primary/50',
    },
    selected: { true: '', false: '' },
  },
  compoundVariants: [
    { variant: 'row', selected: true, className: 'bg-primary/10' },
    { variant: 'card', selected: true, className: 'border-primary bg-primary/5' },
  ],
  defaultVariants: { variant: 'row', selected: false },
})

export interface SelectableItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>,
    Pick<VariantProps<typeof selectableItemVariants>, 'variant'> {
  /** The item the person has picked. Exposed as `aria-current` on a `row` and `aria-pressed` on a `card`. */
  selected?: boolean
}

/** A button that shows whether it is the chosen one of its siblings: a list row or an option card. */
export const SelectableItem = React.forwardRef<HTMLButtonElement, SelectableItemProps>(
  ({ className, variant = 'row', selected = false, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-current={variant === 'row' && selected ? 'true' : undefined}
      aria-pressed={variant === 'card' ? selected : undefined}
      className={cn(selectableItemVariants({ variant, selected }), className)}
      {...props}
    />
  )
)
SelectableItem.displayName = 'SelectableItem'
