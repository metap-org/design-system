import type { Meta, StoryObj } from '@storybook/react'
import { ColumnChart } from './column-chart'

const meta: Meta<typeof ColumnChart> = {
  title: 'Components/ColumnChart',
  component: ColumnChart,
  tags: ['autodocs'],
}
export default meta

export const Default: StoryObj<typeof ColumnChart> = {
  args: {
    ariaLabel: 'Orders per day',
    data: Array.from({ length: 30 }, (_, index) => ({
      key: String(index),
      label: `Day ${index + 1}`,
      value: (index * 7) % 23,
      shown: `${(index * 7) % 23} orders`,
    })),
  },
}
