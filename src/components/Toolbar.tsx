import { TOTAL_STEPS, steps } from '../data/steps'

interface ToolbarProps {
  step: number
  isPlaying: boolean
  onPrev: () => void
  onNext: () => void
  onReset: () => void
  onTogglePlay: () => void
}

export default function Toolbar({
  step,
  isPlaying,
  onPrev,
  onNext,
  onReset,
  onTogglePlay,
}: ToolbarProps) {
  const stepLabel = step > 0 ? steps[step]?.label : 'Click Play to begin'

  return (
    <div
      style={{
        position: 'fixed',
        top: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
      }}
    >
      <div
        style={{
          background: 'rgba(13, 17, 23, 0.85)',
          backdropFilter: 'blur(16px)',
          border: '1px solid #ffffff18',
          borderRadius: 16,
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        }}
      >
        {/* Title */}
        <span
          style={{
            fontSize: 14,
            fontWeight: 700,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            whiteSpace: 'nowrap',
          }}
        >
          JWT Auth Flow
        </span>

        <div style={{ width: 1, height: 24, background: '#ffffff18' }} />

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ToolbarButton onClick={onPrev} disabled={step === 0} title="Previous step">
            ←
          </ToolbarButton>
          <ToolbarButton onClick={onTogglePlay} accent title={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? '⏸' : '▶'}
          </ToolbarButton>
          <ToolbarButton onClick={onNext} disabled={step === TOTAL_STEPS} title="Next step">
            →
          </ToolbarButton>
        </div>

        <div style={{ width: 1, height: 24, background: '#ffffff18' }} />

        {/* Step counter + reset */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 12, color: '#94a3b8', whiteSpace: 'nowrap' }}>
            {step === 0 ? '—' : `Step ${step}`} / {TOTAL_STEPS}
          </span>
          <button
            onClick={onReset}
            title="Reset"
            style={{
              background: 'transparent',
              border: '1px solid #ffffff18',
              borderRadius: 6,
              color: '#64748b',
              cursor: 'pointer',
              fontSize: 11,
              padding: '3px 8px',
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
            Reset
          </button>
        </div>
      </div>

      {/* Step label */}
      <div
        style={{
          fontSize: 12,
          color: step > 0 ? '#94a3b8' : '#475569',
          background: 'rgba(13, 17, 23, 0.7)',
          backdropFilter: 'blur(8px)',
          border: '1px solid #ffffff0a',
          borderRadius: 8,
          padding: '4px 12px',
          transition: 'color 0.3s',
        }}
      >
        {stepLabel}
      </div>
    </div>
  )
}

function ToolbarButton({
  children,
  onClick,
  disabled,
  accent,
  title,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
  accent?: boolean
  title?: string
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        background: accent
          ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
          : 'rgba(255,255,255,0.06)',
        border: accent ? 'none' : '1px solid #ffffff18',
        borderRadius: 8,
        color: disabled ? '#334155' : '#e2e8f0',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontSize: accent ? 14 : 16,
        width: 36,
        height: 36,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s',
        opacity: disabled ? 0.4 : 1,
        boxShadow: accent ? '0 2px 8px rgba(99,102,241,0.4)' : 'none',
      }}
    >
      {children}
    </button>
  )
}
