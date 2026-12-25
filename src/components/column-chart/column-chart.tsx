import * as React from 'react'
import { cn } from '../../lib/utils'

export type ColumnChartDatum = {
  key: string
  /** What the column is, such as a day. */
  label: string
  value: number
  /** The value as a person reads it, such as an amount with its currency. */
  shown: string
}

export interface ColumnChartProps extends React.HTMLAttributes<HTMLElement> {
  data: ColumnChartDatum[]
  /** What the chart is about, for screen readers. */
  ariaLabel: string
  /** Writes the ends of the scale. */
  formatValue?: (value: number) => string
}

/**
 * Many values in order, usually over time. A column shows its label and value when it is pointed at or focused, so
 * there is room for a month of days. For a few categories with their names below, there is `BarChart`.
 */
export const ColumnChart = React.forwardRef<HTMLElement, ColumnChartProps>(
  ({ data, ariaLabel, formatValue = String, className, ...props }, ref) => {
    const [active, setActive] = React.useState<number | null>(null)
    const most = Math.max(1, ...data.map((one) => one.value))
    const current = active === null ? undefined : data[active]
    return (
      <figure ref={ref} aria-label={ariaLabel} className={className} {...props}>
        <p className="h-5 text-right text-xs tabular-nums text-muted-foreground">
          {current ? `${current.label}: ${current.shown}` : null}
        </p>
        <div className="flex gap-2">
          <div className="flex h-36 min-w-6 flex-col justify-between text-right text-xs tabular-nums text-muted-foreground">
            <span>{formatValue(most)}</span>
            <span>{formatValue(0)}</span>
          </div>
          <div className="flex-1">
            <ol
              className="flex h-36 items-end border-b border-border"
              onMouseLeave={() => setActive(null)}
            >
              {data.map((one, index) => (
                <li key={one.key} className="h-full flex-1">
                  <button
                    type="button"
                    aria-label={`${one.label}: ${one.shown}`}
                    className="flex h-full w-full items-end justify-center px-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onBlur={() => setActive(null)}
                  >
                    <span
                      className={cn(
                        'block w-full max-w-10 rounded-t bg-[hsl(var(--chart-1))]',
                        active !== null && active !== index && 'opacity-50'
                      )}
                      style={{ height: `${(Math.max(0, one.value) / most) * 100}%` }}
                    />
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>{data[0]?.label}</span>
              <span>{data.length > 1 ? data[data.length - 1]?.label : null}</span>
            </div>
          </div>
        </div>
      </figure>
    )
  }
)
ColumnChart.displayName = 'ColumnChart'
