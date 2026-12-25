import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { CommitInput } from './commit-input'

const meta: Meta<typeof CommitInput> = {
  title: 'Components/CommitInput',
  component: CommitInput,
  tags: ['autodocs'],
}
export default meta

export const Default: StoryObj<typeof CommitInput> = {
  render: () => {
    function Demo() {
      const [value, setValue] = useState('300')
      return (
        <CommitInput
          label="Width"
          helperText={`Taken: ${value}`}
          value={value}
          onCommit={setValue}
        />
      )
    }
    return <Demo />
  },
}
