import { useEffect, useRef } from 'react'

interface CircleCounterProps {
  value: number
  label: string
  size?: number
  strokeWidth?: number
  /** 0–1 fill ratio for the ring (optional decoration) */
  progress?: number
  dimmed?: boolean
}

export function CircleCounter({
  value,
  label,
  size = 120,
  strokeWidth = 3,
  progress,
  dimmed = false,
}: CircleCounterProps) {
  const radius = (size - strokeWidth * 2) / 2
  const circumference = 2 * Math.PI * radius
  const offset = progress !== undefined ? circumference * (1 - Math.min(progress, 1)) : circumference

  const prevRef = useRef(value)
  const numRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!numRef.current || prevRef.current === value) return
    numRef.current.classList.remove('animate-scale-in')
    // force reflow
    void numRef.current.offsetWidth
    numRef.current.classList.add('animate-scale-in')
    prevRef.current = value
  }, [value])

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className={`rotate-[-90deg] transition-opacity duration-300 ${dimmed ? 'opacity-30' : 'opacity-100'}`}
        >
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#1a1a1a"
            strokeWidth={strokeWidth}
          />
          {/* Progress ring */}
          {progress !== undefined && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#ffffff"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.6s ease-out' }}
            />
          )}
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            ref={numRef}
            className={`font-bold leading-none tabular-nums transition-colors duration-300 ${
              dimmed ? 'text-ink-muted' : 'text-ink'
            }`}
            style={{ fontSize: size * 0.3 }}
          >
            {value}
          </span>
          <span
            className="text-ink-muted font-medium uppercase tracking-widest mt-1"
            style={{ fontSize: size * 0.1 }}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  )
}
