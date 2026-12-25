import type { Meta, StoryObj } from '@storybook/react'
import { FileButton } from './file-button'

const meta: Meta<typeof FileButton> = {
  title: 'Components/FileButton',
  component: FileButton,
  tags: ['autodocs'],
}
export default meta

export const Default: StoryObj<typeof FileButton> = {
  args: { children: 'Add a photo', variant: 'outline', accept: 'image/*', onFiles: () => {} },
}
