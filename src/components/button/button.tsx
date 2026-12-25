import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'
import { Spinner } from '../spinner/spinner'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md text-sm font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-150 ease-out active:translate-y-px focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
        outline:
          'border border-input bg-background shadow-xs hover:border-muted-foreground/40 hover:bg-accent hover:text-accent-foreground',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        /** Text that acts: inline in a sentence or a table cell. Pair with `size="inline"`. */
        link: 'text-primary underline-offset-4 hover:underline',
        destructive: 'bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90',
      },
      size: {
        default: 'h-9 px-md',
        sm: 'h-8 px-sm',
        /** Dense controls inside a row or a matrix cell: a compact ghost trigger. */
        xs: 'h-6 px-1 text-xs',
        /** No box of its own: sits in the line of text (`variant="link"`). */
        inline: 'h-auto p-0 text-xs',
        lg: 'h-10 px-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  /** Shows a spinner before the button's children and forces `disabled` — replaces the
   *  `<Spinner size="sm" className="mr-2" /> + disabled` pattern hand-repeated at call sites
   *  before this prop existed (see docs/component-status.md's Button row). */
  loading?: boolean
  /** For a button that stays on or off. Leave it out for one that only acts. */
  pressed?: boolean
  /** Renders `buttonVariants` styling onto the single child element instead of a `<button>` —
   *  the shadcn/ui `asChild` convention, via Radix's `Slot`. Fixes the gap noted in
   *  `platform-ui/README.md`: no polymorphism equivalent to Mantine's `component={Link}`, so
   *  every nav-link had to hand-render `navAdapter.Link`/`<a>` with `buttonVariants(...)`'s
   *  className instead of an actual `<Button>`. Not compatible with `loading` (a `Slot` has no
   *  button semantics of its own to disable/mark busy) — `loading` is ignored when `asChild`. */
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      loading = false,
      asChild = false,
      pressed,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    if (asChild) {
      return (
        <Slot ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props}>
          {children}
        </Slot>
      )
    }
    return (
      <button
        ref={ref}
        aria-pressed={pressed}
        className={cn(
          buttonVariants({ variant, size }),
          pressed &&
            'border-primary bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary',
          className
        )}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? <Spinner size="sm" label="" /> : null}
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'
