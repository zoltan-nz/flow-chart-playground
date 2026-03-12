import { useState, useEffect, useCallback } from 'react'
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  applyNodeChanges,
  applyEdgeChanges,
} from '@xyflow/react'
import type { NodeTypes, EdgeTypes, NodeChange, EdgeChange } from '@xyflow/react'

import AuthNode from './components/AuthNode'
import AnimatedEdge from './components/AnimatedEdge'
import Toolbar from './components/Toolbar'
import DetailPanel from './components/DetailPanel'

import { baseNodes } from './data/nodes'
import { baseEdges } from './data/edges'
import { steps } from './data/steps'
import { useStepPlayback } from './hooks/useStepPlayback'
import type { NodeData } from './types'

const nodeTypes: NodeTypes = { authNode: AuthNode as never }
const edgeTypes: EdgeTypes = { animatedEdge: AnimatedEdge as never }

export default function App() {
  const { step, isPlaying, goNext, goPrev, reset, togglePlay } = useStepPlayback()
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null)
  const [nodes, setNodes] = useState(baseNodes)
  const [edges, setEdges] = useState(baseEdges)

  const handleNodeClick = useCallback((data: NodeData) => {
    setSelectedNode(data)
  }, [])

  // Update isActive on step change without resetting dragged positions
  useEffect(() => {
    const activeNodeIds = step > 0 ? steps[step].activeNodeIds : []
    const activeEdgeIds = step > 0 ? steps[step].activeEdgeIds : []

    setNodes(prev =>
      prev.map(node => ({
        ...node,
        data: {
          ...node.data,
          isActive: activeNodeIds.includes(node.id),
          onClick: handleNodeClick,
        },
      }))
    )

    setEdges(prev =>
      prev.map(edge => ({
        ...edge,
        data: {
          color: edge.data?.color ?? '#64748b',
          isActive: activeEdgeIds.includes(edge.id),
        },
      }))
    )
  }, [step, handleNodeClick])

  const onNodesChange = useCallback(
    (changes: NodeChange[]) =>
      setNodes(prev => applyNodeChanges(changes, prev) as typeof baseNodes),
    []
  )

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) =>
      setEdges(prev => applyEdgeChanges(changes, prev) as typeof baseEdges),
    []
  )

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0d1117' }}>
      <Toolbar
        step={step}
        isPlaying={isPlaying}
        onPrev={goPrev}
        onNext={goNext}
        onReset={reset}
        onTogglePlay={togglePlay}
      />

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        nodesDraggable
        panOnDrag
        zoomOnScroll
        minZoom={0.5}
        maxZoom={2}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
      >
        <Background variant={BackgroundVariant.Dots} color="#1e2030" gap={20} size={1} />
        <Controls position="bottom-left" />
      </ReactFlow>

      <DetailPanel data={selectedNode} onClose={() => setSelectedNode(null)} />
    </div>
  )
}
