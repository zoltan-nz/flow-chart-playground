import { useState, useEffect, useRef, useCallback } from 'react'
import { TOTAL_STEPS } from '../data/steps'

interface UseStepPlaybackReturn {
  step: number
  isPlaying: boolean
  goNext: () => void
  goPrev: () => void
  reset: () => void
  togglePlay: () => void
}

export function useStepPlayback(totalSteps: number = TOTAL_STEPS): UseStepPlaybackReturn {
  const [step, setStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const goNext = useCallback(() => {
    setStep(s => Math.min(s + 1, totalSteps))
  }, [totalSteps])

  const goPrev = useCallback(() => {
    setStep(s => Math.max(s - 1, 0))
  }, [])

  const reset = useCallback(() => {
    clearTimer()
    setIsPlaying(false)
    setStep(0)
  }, [clearTimer])

  const togglePlay = useCallback(() => {
    setIsPlaying(prev => !prev)
  }, [])

  useEffect(() => {
    if (!isPlaying) {
      clearTimer()
      return
    }

    // Start from step 1 if we're at step 0 or totalSteps
    if (step === 0) {
      setStep(1)
    }

    intervalRef.current = setInterval(() => {
      setStep(current => {
        // TODO: Implement auto-play end behavior
        // When current === totalSteps, choose one:
        //   Loop:         return 1
        //   Pause at end: setIsPlaying(false); return totalSteps
        //
        // Consider: loop gives a continuous demo feel for portfolios;
        // pause-at-end lets viewers read the final step detail.
        //
        // Implement your choice here (5-10 lines):

        if (current < totalSteps) {
          return current + 1
        }
        // <<< YOUR CODE HERE >>>
        if (current === totalSteps) {
          return 1
        }

        return current
      })
    }, 2000)

    return clearTimer
  }, [isPlaying, totalSteps, clearTimer, step])

  return { step, isPlaying, goNext, goPrev, reset, togglePlay }
}
