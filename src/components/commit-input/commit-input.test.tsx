import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { CommitInput } from './commit-input'

describe('CommitInput', () => {
  it('gives the text once somebody is done, not for each letter', async () => {
    const onCommit = vi.fn()
    render(<CommitInput aria-label="Width" value="10" onCommit={onCommit} />)
    const input = screen.getByLabelText('Width')
    await userEvent.clear(input)
    await userEvent.type(input, '25')
    expect(onCommit).not.toHaveBeenCalled()
    fireEvent(input, new Event('change', { bubbles: true }))
    expect(onCommit).toHaveBeenCalledExactlyOnceWith('25')
  })

  it('shows the value again when the owner did not take the text', async () => {
    render(<CommitInput aria-label="Width" value="10" onCommit={() => {}} />)
    const input = screen.getByLabelText('Width')
    await userEvent.type(input, 'x')
    fireEvent(input, new Event('change', { bubbles: true }))
    expect(input).toHaveValue('10')
  })

  it('shows a value that changed elsewhere', () => {
    const { rerender } = render(<CommitInput aria-label="Width" value="10" onCommit={() => {}} />)
    rerender(<CommitInput aria-label="Width" value="11" onCommit={() => {}} />)
    expect(screen.getByLabelText('Width')).toHaveValue('11')
  })
})
