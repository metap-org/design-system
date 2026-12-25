import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ColorInput } from './color-input'

describe('ColorInput', () => {
  it('has a name and gives the chosen color', () => {
    const onValueChange = vi.fn()
    render(<ColorInput aria-label="Color" value="#ff0000" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText('Color'), { target: { value: '#00ff00' } })
    expect(onValueChange).toHaveBeenCalledWith('#00ff00')
  })

  it('has the height of the other controls', () => {
    const { rerender } = render(
      <ColorInput aria-label="c" value="#000000" onValueChange={() => {}} />
    )
    expect(screen.getByLabelText('c')).toHaveClass('h-9')
    rerender(
      <ColorInput aria-label="c" density="compact" value="#000000" onValueChange={() => {}} />
    )
    expect(screen.getByLabelText('c')).toHaveClass('h-8')
  })
})
