import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { NativeSelect } from './native-select'

const options = [
  { value: 'a', label: 'First' },
  { value: 'b', label: 'Second' },
]

describe('NativeSelect', () => {
  it('gives the chosen value', async () => {
    const onValueChange = vi.fn()
    render(
      <NativeSelect aria-label="Pick" value="a" options={options} onValueChange={onValueChange} />
    )
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Pick' }), 'Second')
    expect(onValueChange).toHaveBeenCalledWith('b')
  })

  it('shows the placeholder only as long as nothing is chosen', () => {
    const { rerender } = render(
      <NativeSelect value="" placeholder="None" options={options} onValueChange={() => {}} />
    )
    expect(screen.getByRole('combobox')).toHaveDisplayValue('None')
    rerender(
      <NativeSelect value="b" placeholder="None" options={options} onValueChange={() => {}} />
    )
    expect(screen.getByRole('combobox')).toHaveDisplayValue('Second')
    expect(screen.getByRole('option', { name: 'None' })).toBeDisabled()
  })
})
