import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ColumnChart } from './column-chart'

const data = [
  { key: '1', label: 'May 1', value: 4, shown: '$4.00' },
  { key: '2', label: 'May 2', value: 0, shown: '$0.00' },
  { key: '3', label: 'May 3', value: 8, shown: '$8.00' },
]

describe('ColumnChart', () => {
  it('has a name, and one named column for each value', () => {
    render(<ColumnChart ariaLabel="Income" data={data} formatValue={(value) => `$${value}`} />)
    expect(screen.getByRole('figure', { name: 'Income' })).toBeInTheDocument()
    expect(screen.getAllByRole('button')).toHaveLength(3)
    expect(screen.getByText('$8')).toBeInTheDocument()
  })

  it('shows the value of the column that is pointed at', async () => {
    render(<ColumnChart ariaLabel="Income" data={data} />)
    expect(screen.queryByText('May 1: $4.00')).toBeNull()
    await userEvent.hover(screen.getByRole('button', { name: 'May 1: $4.00' }))
    expect(screen.getByText('May 1: $4.00')).toBeInTheDocument()
  })

  it('bears no data', () => {
    render(<ColumnChart ariaLabel="Income" data={[]} />)
    expect(screen.queryByRole('button')).toBeNull()
  })
})
