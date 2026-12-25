import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Slider } from './slider'

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
}
export default meta

export const Default: StoryObj<typeof Slider> = {
  render: () => {
    function Demo() {
      const [value, setValue] = useState(6)
      return (
        <Slider label={`Size: ${value}`} min={0} max={40} value={value} onValueChange={setValue} />
      )
    }
    return <Demo />
  },
}
