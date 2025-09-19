import React from 'react'

const AnalyticsChart = ({ data, variant, timeRange }) => {
  const maxValue = Math.max(...data.map(d => d.value))
  const minValue = Math.min(...data.map(d => d.value))
  const range = maxValue - minValue

  const getColor = (variant) => {
    switch (variant) {
      case 'views':
        return 'hsl(220 80% 50%)'
      case 'engagement':
        return 'hsl(160 80% 50%)'
      default:
        return 'hsl(220 80% 50%)'
    }
  }

  const formatValue = (value, variant) => {
    if (variant === 'views') {
      return value >= 1000 ? `${(value / 1000).toFixed(1)}K` : value.toString()
    }
    return value.toString()
  }

  return (
    <div className="h-64 w-full">
      {/* Chart Container */}
      <div className="relative h-48 mb-4">
        <svg viewBox="0 0 400 200" className="w-full h-full">
          {/* Grid Lines */}
          {[0, 25, 50, 75, 100].map((line) => (
            <line
              key={line}
              x1="0"
              y1={200 - (line / 100) * 200}
              x2="400"
              y2={200 - (line / 100) * 200}
              stroke="hsl(220 15% 20%)"
              strokeWidth="1"
            />
          ))}

          {/* Data Line */}
          <polyline
            fill="none"
            stroke={getColor(variant)}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={data.map((point, index) => {
              const x = (index / (data.length - 1)) * 400
              const normalizedValue = range > 0 ? (point.value - minValue) / range : 0.5
              const y = 200 - (normalizedValue * 180 + 10)
              return `${x},${y}`
            }).join(' ')}
          />

          {/* Data Points */}
          {data.map((point, index) => {
            const x = (index / (data.length - 1)) * 400
            const normalizedValue = range > 0 ? (point.value - minValue) / range : 0.5
            const y = 200 - (normalizedValue * 180 + 10)
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="4"
                fill={getColor(variant)}
                className="drop-shadow-sm"
              />
            )
          })}

          {/* Area Fill */}
          <path
            d={`M 0,200 ${data.map((point, index) => {
              const x = (index / (data.length - 1)) * 400
              const normalizedValue = range > 0 ? (point.value - minValue) / range : 0.5
              const y = 200 - (normalizedValue * 180 + 10)
              return `L ${x},${y}`
            }).join(' ')} L 400,200 Z`}
            fill={`url(#gradient-${variant})`}
            opacity="0.1"
          />

          {/* Gradient Definition */}
          <defs>
            <linearGradient id={`gradient-${variant}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={getColor(variant)} stopOpacity="0.3" />
              <stop offset="100%" stopColor={getColor(variant)} stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* X-Axis Labels */}
      <div className="flex justify-between text-xs text-gray-400">
        {data.map((point, index) => {
          if (index % Math.ceil(data.length / 4) === 0 || index === data.length - 1) {
            return (
              <div key={index}>
                {new Date(point.date).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </div>
            )
          }
          return null
        })}
      </div>

      {/* Summary Stats */}
      <div className="flex justify-between items-center mt-4 text-sm">
        <div className="text-gray-400">
          Min: <span className="text-white">{formatValue(minValue, variant)}</span>
        </div>
        <div className="text-gray-400">
          Max: <span className="text-white">{formatValue(maxValue, variant)}</span>
        </div>
        <div className="text-gray-400">
          Avg: <span className="text-white">
            {formatValue(Math.round(data.reduce((sum, d) => sum + d.value, 0) / data.length), variant)}
          </span>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsChart