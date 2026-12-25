import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Dialog, DialogContent, DialogTitle } from '../components/dialog'
import { NumberInput } from '../components/number-input'
import { Pagination } from '../components/pagination'
import { Spinner } from '../components/spinner'
import { UiTextsProvider } from './texts'

const english = {
  increase: 'Increase',
  decrease: 'Decrease',
  close: 'Close',
  previous: 'Back',
  next: 'Next',
  previousPage: 'Previous page',
  nextPage: 'Next page',
  loading: 'Loading',
}

describe('UiTextsProvider', () => {
  it('changes what the components say by themselves', () => {
    render(
      <UiTextsProvider texts={english}>
        <NumberInput aria-label="Pieces" />
        <Pagination page={1} totalPages={2} onPageChange={() => {}} />
        <Spinner />
      </UiTextsProvider>
    )
    expect(screen.getByRole('button', { name: 'Increase' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Decrease' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next page' })).toHaveTextContent('Next')
    expect(screen.getByRole('status')).toHaveTextContent('Loading')
  })

  it('reaches a dialog, which is elsewhere in the page', () => {
    render(
      <UiTextsProvider texts={english}>
        <Dialog open>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>Title</DialogTitle>
          </DialogContent>
        </Dialog>
      </UiTextsProvider>
    )
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })
})
