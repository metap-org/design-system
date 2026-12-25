import * as React from 'react'
import { cn } from '../../lib/utils'

/**
 * The top of every page: where one came from, what this is, its status, and what one can do. All
 * pages have the same one, so that a title and a button are where the last page had them.
 */
export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode
  description?: React.ReactNode
  /** A link to the page above, on a line of its own over the title. */
  back?: React.ReactNode
  /** Badges next to the title. */
  status?: React.ReactNode
  /** Buttons at the right. One of them, the last, may be of the variant `default`. */
  actions?: React.ReactNode
}

export const PageHeader = React.forwardRef<HTMLDivElement, PageHeaderProps>(
  ({ title, description, back, status, actions, className, ...props }, ref) => (
    <div ref={ref} className={cn('mb-4 flex flex-col gap-1', className)} {...props}>
      {back ? <div className="flex text-sm text-muted-foreground">{back}</div> : null}
      <div className="flex flex-wrap items-start justify-between gap-x-md gap-y-2">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex min-h-9 min-w-0 flex-wrap items-center gap-2">
            <h1 className="min-w-0 break-words text-xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            {status}
          </div>
          {description ? <div className="text-sm text-muted-foreground">{description}</div> : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
    </div>
  )
)
PageHeader.displayName = 'PageHeader'
