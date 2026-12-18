import * as React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { SelectableItem } from './selectable-item'

describe('SelectableItem', () => {
  it('marks a selected row with aria-current', () => {
    render(<SelectableItem selected>Admin</SelectableItem>)
    const item = screen.getByRole('button', { name: 'Admin' })
    expect(item).toHaveAttribute('aria-current', 'true')
    expect(item).toHaveClass('bg-primary/10')
  })

  it('leaves an unselected row unmarked', () => {
    render(<SelectableItem>Admin</SelectableItem>)
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-current')
  })

  it('marks a card with aria-pressed', () => {
    render(
      <SelectableItem variant="card" selected>
        Strict
      </SelectableItem>
    )
    const item = screen.getByRole('button', { name: 'Strict' })
    expect(item).toHaveAttribute('aria-pressed', 'true')
    expect(item).toHaveClass('border-primary')
  })

  it('is a plain button that does not submit a form', () => {
    render(<SelectableItem>Admin</SelectableItem>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })

  it('calls onClick', async () => {
    const onClick = vi.fn()
    render(<SelectableItem onClick={onClick}>Admin</SelectableItem>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
