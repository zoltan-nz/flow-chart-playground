import { memo } from 'react'
import { getBezierPath, EdgeLabelRenderer } from '@xyflow/react'
import type { EdgeProps } from '@xyflow/react'
import type { EdgeData } from '../types'

function AnimatedEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data: rawData,
  label,
}: EdgeProps) {
  const data = rawData as unknown as EdgeData | undefined
  const color = data?.color ?? '#64748b'
  const isActive = data?.isActive ?? false
  const markerId = `arrow-${color.replace('#', '')}-${id}`

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  })

  return (
    <>
      <defs>
        <marker
          id={markerId}
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path d="M0,0 L0,6 L8,3 z" fill={color} />
        </marker>
      </defs>

      <path
        id={id}
        d={edgePath}
        fill="none"
        stroke={color}
        strokeWidth={isActive ? 2.5 : 1.5}
        strokeDasharray="6 3"
        strokeOpacity={isActive ? 1 : 0.2}
        markerEnd={`url(#${markerId})`}
        style={{
          animation: isActive ? 'dashFlow 1s linear infinite' : 'none',
          transition: 'stroke-opacity 0.3s, stroke-width 0.3s',
          filter: isActive ? `drop-shadow(0 0 4px ${color}80)` : 'none',
        }}
      />

      {label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'none',
              fontSize: 10,
              fontWeight: 600,
              color: isActive ? color : '#475569',
              background: '#0d1117',
              border: `1px solid ${isActive ? `${color}40` : '#ffffff12'}`,
              borderRadius: 4,
              padding: '2px 6px',
              letterSpacing: '0.03em',
              whiteSpace: 'nowrap',
              transition: 'color 0.3s, border-color 0.3s',
            }}
          >
            {label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
}

export default memo(AnimatedEdge)
