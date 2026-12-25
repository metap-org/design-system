import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Slider } from './slider'

describe('Slider', () => {
  it('gives numbers and belongs to its label', () => {
    const onValueChange = vi.fn()
    render(<Slider label="Size" min={0} max={40} value={6} onValueChange={onValueChange} />)
    const slider = screen.getByRole('slider', { name: 'Size' })
    expect(slider).toHaveValue('6')
    fireEvent.change(slider, { target: { value: '12' } })
    expect(onValueChange).toHaveBeenCalledWith(12)
  })

  it('takes an aria-label in place of a visible one', () => {
    render(<Slider aria-label="Size" value={1} onValueChange={() => {}} disabled />)
    expect(screen.getByRole('slider', { name: 'Size' })).toBeDisabled()
  })
})
