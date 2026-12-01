import { useState, useCallback, useEffect } from "react"
import ReactFlow, {
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow"
import type { NodeChange, EdgeChange, Node, Edge } from "reactflow"
import "reactflow/dist/style.css"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import { apiClient } from "../api/client"
import type { GraphNode } from "../types"
import { Network, Maximize, Target, BookOpen } from "lucide-react"

const nodeColor = (type: string) => {
  switch (type) {
    case "Technology":
      return "#3b82f6"
    case "Service/Component":
      return "#10b981"
    case "Document":
      return "#f59e0b"
    default:
      return "#6b7280"
  }
}

export default function KnowledgeGraph() {
  const [nodes, setNodes] = useState<Node[]>([])
  const [edges, setEdges] = useState<Edge[]>([])
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null)

  useEffect(() => {
    apiClient.getGraph().then((data) => {
      const reactFlowNodes: Node[] = data.nodes.map((n, i) => ({
        id: n.id,
        data: { ...n },
        position: { x: (i % 3) * 250, y: Math.floor(i / 3) * 150 },
        style: {
          background: "hsl(var(--card))",
          color: "hsl(var(--card-foreground))",
          border: `2px solid ${nodeColor(n.type)}`,
          borderRadius: "var(--radius)",
          padding: "10px",
          minWidth: "150px",
          textAlign: "center",
          fontWeight: 500,
          boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
        },
      }))

      const reactFlowEdges: Edge[] = data.edges.map((e) => ({
        id: `${e.source}-${e.target}`,
        source: e.source,
        target: e.target,
        label: e.type,
        animated: e.type === "USES" || e.type === "DEPENDS_ON",
        markerEnd: { type: MarkerType.ArrowClosed, color: "#888" },
        style: { stroke: "#888", strokeWidth: 2 },
        labelStyle: { fill: "#888", fontWeight: 600, fontSize: 10 },
        labelBgStyle: { fill: "hsl(var(--background))", fillOpacity: 0.8 },
      }))

      setNodes(reactFlowNodes)
      setEdges(reactFlowEdges)
    })
  }, [])

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  )

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  )

  const onNodeClick = (_: React.MouseEvent, node: Node) => {
    setSelectedNode(node.data as GraphNode)
  }

  return (
    <div className="h-full flex flex-col relative">
      <div className="mb-4">
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Network className="h-6 w-6 text-primary" />
          Knowledge Graph Explorer
        </h2>
        <p className="text-muted-foreground text-sm mt-1">
          Navigate technologies, services, and document relationships.
        </p>
      </div>

      <div className="flex-1 flex gap-4 overflow-hidden">
        <div className="flex-1 border rounded-lg overflow-hidden bg-muted/10 relative shadow-inner">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={onNodeClick}
            fitView
            attributionPosition="bottom-right"
          >
            <Background color="#ccc" gap={16} />
            <Controls className="bg-background border-border shadow-sm" />
          </ReactFlow>

          <div className="absolute top-4 left-4 flex gap-2">
            <Badge variant="outline" style={{ borderColor: "#3b82f6" }}>Technology</Badge>
            <Badge variant="outline" style={{ borderColor: "#10b981" }}>Service</Badge>
            <Badge variant="outline" style={{ borderColor: "#f59e0b" }}>Document</Badge>
          </div>
        </div>

        {selectedNode && (
          <div className="w-80 flex flex-col">
            <Card className="h-full flex flex-col shadow-md border-primary/20">
              <CardHeader className="bg-muted/30 border-b pb-4">
                <Badge className="w-fit mb-2" variant="secondary">{selectedNode.type}</Badge>
                <CardTitle className="text-xl">{selectedNode.label}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto pt-4 space-y-6">
                <div>
                  <h4 className="text-sm font-semibold mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedNode.description || "No description available in the knowledge graph."}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-2">Connected Relationships</h4>
                  <div className="space-y-2">
                    {edges
                      .filter((e) => e.source === selectedNode.id || e.target === selectedNode.id)
                      .map((e) => {
                        const isSource = e.source === selectedNode.id
                        const relatedNodeId = isSource ? e.target : e.source
                        const relatedNode = nodes.find((n) => n.id === relatedNodeId)
                        return (
                          <div key={e.id} className="text-xs flex items-center gap-2 p-2 bg-muted/50 rounded-md border">
                            <span className="font-mono text-primary">{isSource ? "Out" : "In"}</span>
                            <span className="font-semibold">{e.label}</span>
                            <span className="truncate flex-1">{relatedNode?.data.label}</span>
                          </div>
                        )
                      })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-auto pt-4">
                  <Button variant="outline" size="sm" className="w-full"><Maximize className="w-4 h-4 mr-2" /> Focus</Button>
                  <Button variant="default" size="sm" className="w-full"><BookOpen className="w-4 h-4 mr-2" /> Details</Button>
                  <Button variant="secondary" size="sm" className="col-span-2 w-full"><Target className="w-4 h-4 mr-2" /> Ask about this entity</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
