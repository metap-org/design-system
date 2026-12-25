import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button/button'

const iconButtonSizeVariants = cva('inline-flex shrink-0 items-center justify-center', {
  variants: {
    size: {
      xs: 'h-7 w-7',
      sm: 'h-8 w-8',
      default: 'h-9 w-9',
      lg: 'h-10 w-10',
    },
  },
  defaultVariants: {
    size: 'default',
  },
})

export interface IconButtonProps
  extends
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'size'>,
    Pick<VariantProps<typeof buttonVariants>, 'variant'>,
    VariantProps<typeof iconButtonSizeVariants> {
  icon: React.ReactNode
  /** Required — an icon-only button has no visible text, so an accessible name must be supplied explicitly. */
  'aria-label': string
  /** For a button that stays on or off, such as a tool. Leave it out for one that only acts. */
  pressed?: boolean
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, size, icon, pressed, ...props }, ref) => (
    <button
      ref={ref}
      aria-pressed={pressed}
      className={cn(
        buttonVariants({ variant }),
        iconButtonSizeVariants({ size }),
        'p-0',
        pressed &&
          'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground',
        className
      )}
      {...props}
    >
      {icon}
    </button>
  )
)
IconButton.displayName = 'IconButton'
