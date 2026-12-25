import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { NativeSelect } from './native-select'

const meta: Meta<typeof NativeSelect> = {
  title: 'Components/NativeSelect',
  component: NativeSelect,
  tags: ['autodocs'],
}
export default meta

const options = [
  { value: 'front', label: 'Front' },
  { value: 'back', label: 'Back' },
]

export const Compact: StoryObj<typeof NativeSelect> = {
  render: () => {
    function Demo() {
      const [value, setValue] = useState('')
      return (
        <NativeSelect
          aria-label="Side"
          density="compact"
          placeholder="Choose a side"
          value={value}
          options={options}
          onValueChange={setValue}
        />
      )
    }
    return <Demo />
  },
}
