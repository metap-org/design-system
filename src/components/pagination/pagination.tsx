import * as React from 'react'
import { useUiTexts } from '../../lib/texts'
import { cn } from '../../lib/utils'

function getPageList(page: number, totalPages: number, siblingCount: number): (number | 'ellipsis')[] {
  const totalSlots = siblingCount * 2 + 5 // first + last + current + 2 possible ellipses
  if (totalSlots >= totalPages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const leftSibling = Math.max(page - siblingCount, 1)
  const rightSibling = Math.min(page + siblingCount, totalPages)
  const showLeftEllipsis = leftSibling > 2
  const showRightEllipsis = rightSibling < totalPages - 1

  const pages: (number | 'ellipsis')[] = [1]
  if (showLeftEllipsis) pages.push('ellipsis')
  for (let i = leftSibling; i <= rightSibling; i++) {
    if (i !== 1 && i !== totalPages) pages.push(i)
  }
  if (showRightEllipsis) pages.push('ellipsis')
  if (totalPages !== 1) pages.push(totalPages)
  return pages
}

export interface PaginationProps extends React.ComponentPropsWithoutRef<'nav'> {
  /** 1-indexed current page. */
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  /** Page numbers shown on each side of the current page. Default 1. */
  siblingCount?: number
  /** Visible text of the previous/next buttons. Default to those of `UiTextsProvider`. */
  previousLabel?: string
  nextLabel?: string
}

export const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  ({ className, page, totalPages, onPageChange, siblingCount = 1, previousLabel, nextLabel, ...props }, ref) => {
    const texts = useUiTexts()
    const pages = getPageList(page, totalPages, siblingCount)

    const goTo = (target: number) => {
      if (target >= 1 && target <= totalPages && target !== page) onPageChange(target)
    }

    return (
      <nav ref={ref} aria-label="pagination" className={cn('flex items-center gap-1', className)} {...props}>
        <button
          type="button"
          aria-label={texts.previousPage}
          disabled={page <= 1}
          onClick={() => goTo(page - 1)}
          className="inline-flex h-8 items-center rounded-md px-sm text-sm transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50"
        >
          {previousLabel ?? texts.previous}
        </button>
        {pages.map((p, i) =>
          p === 'ellipsis' ? (
            <span key={`ellipsis-${i}`} aria-hidden="true" className="flex h-8 w-8 items-center justify-center text-muted-foreground">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              aria-current={p === page ? 'page' : undefined}
              onClick={() => goTo(p)}
              className={cn(
                'inline-flex h-8 w-8 items-center justify-center rounded-md text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
                p === page && 'bg-accent font-medium text-accent-foreground'
              )}
            >
              {p}
            </button>
          )
        )}
        <button
          type="button"
          aria-label={texts.nextPage}
          disabled={page >= totalPages}
          onClick={() => goTo(page + 1)}
          className="inline-flex h-8 items-center rounded-md px-sm text-sm transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50"
        >
          {nextLabel ?? texts.next}
        </button>
      </nav>
    )
  }
)
Pagination.displayName = 'Pagination'
