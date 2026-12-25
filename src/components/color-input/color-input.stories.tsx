import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ColorInput } from './color-input'

const meta: Meta<typeof ColorInput> = {
  title: 'Components/ColorInput',
  component: ColorInput,
  tags: ['autodocs'],
}
export default meta

export const Default: StoryObj<typeof ColorInput> = {
  render: () => {
    function Demo() {
      const [value, setValue] = useState('#1d4ed8')
      return <ColorInput aria-label="Color" value={value} onValueChange={setValue} />
    }
    return <Demo />
  },
}
