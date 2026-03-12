import { memo } from 'react'
import { Handle, Position } from '@xyflow/react'
import type { NodeProps } from '@xyflow/react'
import type { NodeData } from '../types'

function AuthNode({ data: rawData }: NodeProps) {
  const data = rawData as unknown as NodeData
  const { label, subtitle, color, badge, icon, isActive, onClick } = data

  return (
    <div
      onClick={() => onClick?.(data)}
      style={{
        width: 220,
        background: isActive
          ? `linear-gradient(135deg, ${color}22 0%, ${color}11 100%)`
          : 'linear-gradient(135deg, #ffffff08 0%, #ffffff04 100%)',
        border: `1px solid ${isActive ? color : '#ffffff18'}`,
        borderRadius: 12,
        padding: '14px 16px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: isActive
          ? `0 0 20px ${color}40, 0 4px 24px rgba(0,0,0,0.4)`
          : '0 4px 16px rgba(0,0,0,0.3)',
        backdropFilter: 'blur(12px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow ring when active */}
      {isActive && (
        <div
          style={{
            position: 'absolute',
            inset: -1,
            borderRadius: 12,
            border: `1px solid ${color}80`,
            pointerEvents: 'none',
          }}
        />
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 22 }}>{icon}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color,
                background: `${color}20`,
                border: `1px solid ${color}40`,
                borderRadius: 4,
                padding: '1px 6px',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              {badge}
            </span>
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: isActive ? '#ffffff' : '#e2e8f0',
              lineHeight: 1.2,
              transition: 'color 0.3s',
            }}
          >
            {label}
          </div>
          <div
            style={{
              fontSize: 11,
              color: isActive ? `${color}cc` : '#64748b',
              marginTop: 2,
              transition: 'color 0.3s',
            }}
          >
            {subtitle}
          </div>
        </div>
      </div>

      <Handle
        type="target"
        position={Position.Left}
        style={{ background: color, border: `2px solid ${color}`, width: 8, height: 8 }}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={{ background: color, border: `2px solid ${color}`, width: 8, height: 8 }}
      />
      <Handle
        type="target"
        position={Position.Top}
        id="top-target"
        style={{ background: color, border: `2px solid ${color}`, width: 8, height: 8 }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom-source"
        style={{ background: color, border: `2px solid ${color}`, width: 8, height: 8 }}
      />
    </div>
  )
}

export default memo(AuthNode)
