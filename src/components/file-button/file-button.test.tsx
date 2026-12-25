import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { FileButton } from './file-button'

const inputOf = (container: HTMLElement) =>
  container.querySelector('input[type=file]') as HTMLInputElement

describe('FileButton', () => {
  it('opens the picker of the browser', async () => {
    const { container } = render(<FileButton onFiles={() => {}}>Add</FileButton>)
    const click = vi.spyOn(inputOf(container), 'click')
    await userEvent.click(screen.getByRole('button', { name: 'Add' }))
    expect(click).toHaveBeenCalledOnce()
  })

  it('gives the files, and nothing when the picker was closed', () => {
    const onFiles = vi.fn()
    const { container } = render(
      <FileButton accept="image/png" onFiles={onFiles}>
        Add
      </FileButton>
    )
    const input = inputOf(container)
    expect(input).toHaveAttribute('accept', 'image/png')
    const file = new File(['x'], 'a.png', { type: 'image/png' })
    fireEvent.change(input, { target: { files: [file] } })
    expect(onFiles).toHaveBeenCalledWith([file])
    fireEvent.change(input, { target: { files: [] } })
    expect(onFiles).toHaveBeenCalledOnce()
  })

  it('does not open while it is loading', () => {
    render(
      <FileButton loading onFiles={() => {}}>
        Add
      </FileButton>
    )
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
