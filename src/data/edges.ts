import type { Edge } from '@xyflow/react'
import type { EdgeData } from '../types'

export const baseEdges: Edge<EdgeData>[] = [
  {
    id: 'e1',
    source: 'client-top',
    target: 'auth-server',
    type: 'animatedEdge',
    label: 'POST /login',
    data: { color: '#6366f1', isActive: false },
  },
  {
    id: 'e2',
    source: 'auth-server',
    target: 'database',
    type: 'animatedEdge',
    label: 'verify hash',
    data: { color: '#06b6d4', isActive: false },
  },
  {
    id: 'e3',
    source: 'auth-server',
    target: 'secret-key',
    type: 'animatedEdge',
    label: 'sign JWT',
    data: { color: '#f59e0b', isActive: false },
  },
  {
    id: 'e4',
    source: 'auth-server',
    target: 'client-top',
    type: 'animatedEdge',
    label: 'JWT token',
    data: { color: '#10b981', isActive: false },
  },
  {
    id: 'e5',
    source: 'client-bottom',
    target: 'api-server',
    type: 'animatedEdge',
    label: 'GET /api/orders Bearer',
    data: { color: '#6366f1', isActive: false },
  },
  {
    id: 'e6',
    source: 'api-server',
    target: 'secret-key',
    type: 'animatedEdge',
    label: 'verify sig',
    data: { color: '#f59e0b', isActive: false },
  },
  {
    id: 'e7',
    source: 'api-server',
    target: 'resource',
    type: 'animatedEdge',
    label: '200 OK',
    data: { color: '#10b981', isActive: false },
  },
]
