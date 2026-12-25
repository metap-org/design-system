import * as React from 'react'
import { Input, type InputProps } from '../input/input'

export interface CommitInputProps extends Omit<InputProps, 'value' | 'defaultValue' | 'onChange'> {
  /** What is shown while nobody types. */
  value: string
  onCommit: (text: string) => void
}

/**
 * An `Input` whose text is taken when somebody has finished: with Enter, with the arrows of a number, or by going on to
 * something else. For values that are applied at once, where each letter on the way would be a change of its own.
 * A text that the owner does not take is replaced by `value` again.
 */
export const CommitInput = React.forwardRef<HTMLInputElement, CommitInputProps>(
  ({ value, onCommit, ...props }, ref) => {
    const input = React.useRef<HTMLInputElement>(null)
    React.useImperativeHandle(ref, () => input.current!)
    React.useEffect(() => {
      if (input.current) input.current.value = value
    }, [value])
    // React has an event for each letter only. This is the `change` of the browser.
    React.useEffect(() => {
      const element = input.current
      if (!element) return
      const done = () => {
        const text = element.value
        element.value = value
        onCommit(text)
      }
      element.addEventListener('change', done)
      return () => element.removeEventListener('change', done)
    })
    return <Input ref={input} defaultValue={value} {...props} />
  }
)
CommitInput.displayName = 'CommitInput'
