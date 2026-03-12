import type { StepDefinition } from '../types'

export const TOTAL_STEPS = 5

export const steps: Record<number, StepDefinition> = {
  1: {
    label: 'Login Request',
    activeEdgeIds: ['e1'],
    activeNodeIds: ['client-top', 'auth-server'],
  },
  2: {
    label: 'Credential Verification',
    activeEdgeIds: ['e2'],
    activeNodeIds: ['auth-server', 'database'],
  },
  3: {
    label: 'JWT Signing & Response',
    activeEdgeIds: ['e3', 'e4'],
    activeNodeIds: ['auth-server', 'secret-key', 'client-top'],
  },
  4: {
    label: 'Authenticated Request',
    activeEdgeIds: ['e5'],
    activeNodeIds: ['client-bottom', 'api-server'],
  },
  5: {
    label: 'Token Verification & Response',
    activeEdgeIds: ['e6', 'e7'],
    activeNodeIds: ['api-server', 'secret-key', 'resource'],
  },
}
