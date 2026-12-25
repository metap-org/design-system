import * as React from 'react'
import { Button, type ButtonProps } from '../button/button'

export interface FileButtonProps extends Omit<ButtonProps, 'onClick' | 'type' | 'asChild'> {
  /** As in `FileUpload`, but only what the browser offers: a person can still pick another type. */
  accept?: string
  multiple?: boolean
  /** Called with at least one file. */
  onFiles: (files: File[]) => void
}

/** A button that opens the file picker, where the big area of `FileUpload` has no room. */
export const FileButton = React.forwardRef<HTMLButtonElement, FileButtonProps>(
  ({ accept, multiple, onFiles, children, ...props }, ref) => {
    const input = React.useRef<HTMLInputElement>(null)
    return (
      <>
        <Button ref={ref} {...props} type="button" onClick={() => input.current?.click()}>
          {children}
        </Button>
        <input
          ref={input}
          type="file"
          hidden
          aria-hidden
          tabIndex={-1}
          accept={accept}
          multiple={multiple}
          onChange={(event) => {
            const files = Array.from(event.target.files ?? [])
            // So that the same file can be picked again.
            event.target.value = ''
            if (files.length > 0) onFiles(files)
          }}
        />
      </>
    )
  }
)
FileButton.displayName = 'FileButton'
