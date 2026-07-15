import { cn } from '../../lib/utils'

const iconBgMap = {
  default: 'bg-primary-soft dark:bg-primary-dark-soft text-primary dark:text-primary-dark',
  success: 'bg-success-soft dark:bg-success-dark-soft text-success dark:text-success-dark',
  danger: 'bg-danger-soft dark:bg-danger-dark-soft text-danger dark:text-danger-dark',
  warning: 'bg-warning-soft dark:bg-warning-dark-soft text-warning dark:text-warning-dark',
}

export default function SummaryCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  variant = 'default',
  trend = 'up',
}) {
  const isPositive = trend === 'up'

  return (
    <div className="card card-hover group">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
          <p className="text-metric tabular-nums text-slate-900 dark:text-white">
            {value}
          </p>
          {change !== undefined && (
            <div className="flex items-center gap-1.5">
              <span
                className={cn(
                  'inline-flex items-center gap-0.5 text-xs font-medium',
                  isPositive ? 'text-success dark:text-success-dark' : 'text-danger dark:text-danger-dark'
                )}
              >
                <svg
                  className={cn('h-3 w-3', !isPositive && 'rotate-180')}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M18 15l-6-6-6 6" />
                </svg>
                {change}
              </span>
              {changeLabel && (
                <span className="text-xs text-slate-400">{changeLabel}</span>
              )}
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn('rounded-xl p-3 transition-transform duration-200 group-hover:scale-110', iconBgMap[variant])}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  )
}
