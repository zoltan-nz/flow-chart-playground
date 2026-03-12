import type { NodeData } from '../types'

interface DetailPanelProps {
  data: NodeData | null
  onClose: () => void
}

export default function DetailPanel({ data, onClose }: DetailPanelProps) {
  const isOpen = data !== null

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: 320,
        height: '100vh',
        background: '#0f1117',
        borderLeft: '1px solid #ffffff12',
        zIndex: 20,
        display: 'flex',
        flexDirection: 'column',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: isOpen ? '-8px 0 32px rgba(0,0,0,0.5)' : 'none',
      }}
    >
      {data && (
        <>
          {/* Header */}
          <div
            style={{
              padding: '20px 20px 16px',
              borderBottom: '1px solid #ffffff0f',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
            }}
          >
            <span style={{ fontSize: 28 }}>{data.icon}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: data.color,
                    background: `${data.color}20`,
                    border: `1px solid ${data.color}40`,
                    borderRadius: 4,
                    padding: '2px 7px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {data.detail.tag}
                </span>
              </div>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#f1f5f9' }}>
                {data.label}
              </h3>
              <p style={{ margin: '2px 0 0', fontSize: 12, color: '#64748b' }}>{data.subtitle}</p>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid #ffffff18',
                borderRadius: 6,
                color: '#64748b',
                cursor: 'pointer',
                fontSize: 14,
                width: 28,
                height: 28,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLButtonElement).style.color = '#e2e8f0'
                ;(e.currentTarget as HTMLButtonElement).style.borderColor = '#ffffff30'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLButtonElement).style.color = '#64748b'
                ;(e.currentTarget as HTMLButtonElement).style.borderColor = '#ffffff18'
              }}
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <div style={{ padding: '20px', flex: 1, overflowY: 'auto' }}>
            <p
              style={{
                margin: '0 0 20px',
                fontSize: 13,
                color: '#94a3b8',
                lineHeight: 1.65,
              }}
            >
              {data.detail.description}
            </p>

            {data.detail.code && (
              <div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: '#475569',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    marginBottom: 8,
                  }}
                >
                  Example
                </div>
                <pre
                  style={{
                    margin: 0,
                    padding: '14px 16px',
                    background: '#0a0d14',
                    border: `1px solid ${data.color}30`,
                    borderRadius: 8,
                    fontSize: 11.5,
                    color: '#a5f3fc',
                    lineHeight: 1.7,
                    overflowX: 'auto',
                    fontFamily: '"Fira Code", "JetBrains Mono", "Cascadia Code", monospace',
                  }}
                >
                  <code>{data.detail.code}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Footer accent */}
          <div
            style={{
              height: 3,
              background: `linear-gradient(90deg, transparent, ${data.color}, transparent)`,
              opacity: 0.5,
            }}
          />
        </>
      )}
    </div>
  )
}
