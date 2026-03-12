export interface NodeData {
  label: string
  subtitle: string
  color: string
  badge: string
  icon: string
  isActive: boolean
  detail: {
    tag: string
    description: string
    code?: string
  }
  onClick?: (data: NodeData) => void
  [key: string]: unknown
}

export interface EdgeData {
  color: string
  isActive: boolean
  [key: string]: unknown
}

export interface StepDefinition {
  label: string
  activeEdgeIds: string[]
  activeNodeIds: string[]
}
