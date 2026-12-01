import { useState, useEffect } from "react"
import { Search, Filter, FileText, ChevronRight, Hash, Link as LinkIcon } from "lucide-react"
import { Input } from "../components/ui/input"
import { Badge } from "../components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { apiClient } from "../api/client"
import type { Document, GraphNode, Relationship } from "../types"

export default function DocumentExplorer() {
  const [docs, setDocs] = useState<Document[]>([])
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null)
  const [search, setSearch] = useState("")

  const [graphData, setGraphData] = useState<{ nodes: GraphNode[]; edges: Relationship[] }>({ nodes: [], edges: [] })

  useEffect(() => {
    apiClient.getDocuments().then(setDocs)
    apiClient.getGraph().then(setGraphData)
  }, [])

  const filteredDocs = docs.filter((d) => d.metadata.filename.toLowerCase().includes(search.toLowerCase()))

  if (selectedDoc) {
    return (
      <div className="h-full flex flex-col space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground pb-2 border-b">
          <button onClick={() => setSelectedDoc(null)} className="hover:text-foreground">Documents</button>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground font-medium">{selectedDoc.metadata.filename}</span>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 overflow-hidden">
          {/* Left: Document Navigation */}
          <div className="col-span-1 border-r pr-4 flex flex-col space-y-6 overflow-y-auto">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Navigation</h4>
              <div className="space-y-1">
                <Button variant="secondary" className="w-full justify-start h-8 text-xs">Overview</Button>
                <Button variant="ghost" className="w-full justify-start h-8 text-xs">Sections</Button>
                <Button variant="ghost" className="w-full justify-start h-8 text-xs">Pages (1-{selectedDoc.pages})</Button>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Metadata</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Type</span><span>{selectedDoc.metadata.type}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Version</span><span>{selectedDoc.metadata.version}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Indexed</span><span>{selectedDoc.metadata.indexed_date}</span></div>
              </div>
            </div>
          </div>

          {/* Center: Content Preview */}
          <div className="col-span-2 flex flex-col border rounded-lg bg-card shadow-sm overflow-hidden">
            <div className="border-b bg-muted/30 p-4 flex items-center justify-between">
              <h3 className="font-semibold flex items-center gap-2"><FileText className="w-4 h-4 text-primary" /> Page 12 - Database Architecture</h3>
            </div>
            <div className="flex-1 p-8 overflow-y-auto bg-background/50 font-serif leading-relaxed text-muted-foreground">
              <h2 className="text-2xl font-bold text-foreground mb-4">Database Architecture</h2>
              <p className="mb-4">
                Service A connects to the central <strong className="text-foreground bg-primary/10 px-1 rounded">PostgreSQL</strong> cluster for transactional data.
                The API is powered by <strong className="text-foreground bg-primary/10 px-1 rounded">FastAPI</strong>, leveraging Python's async capabilities
                to maintain high throughput even under significant load.
              </p>
              <p>
                In order to authenticate requests, the service depends on the <strong className="text-foreground bg-primary/10 px-1 rounded">Authentication Service</strong>,
                which validates JWT tokens and enforces role-based access control.
              </p>
            </div>
          </div>

          {/* Right: Knowledge Panel */}
          <div className="col-span-1 border-l pl-4 flex flex-col space-y-6 overflow-y-auto">
            <div>
              <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                <Hash className="h-5 w-5 text-primary" />
                Extracted Entities
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedDoc.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary">{tech}</Badge>
                ))}
                <Badge variant="outline">Service A</Badge>
                <Badge variant="outline">Authentication Service</Badge>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                <LinkIcon className="h-5 w-5 text-primary" />
                Knowledge Graph
              </h3>
              <div className="space-y-3">
                {graphData.edges.filter((e) => e.source === "svc-a" || e.target === "svc-a").slice(0, 4).map((e, i) => {
                  const source = graphData.nodes.find((n) => n.id === e.source)?.label || e.source
                  const target = graphData.nodes.find((n) => n.id === e.target)?.label || e.target
                  return (
                    <Card key={i} className="shadow-none border-dashed bg-muted/30">
                      <CardContent className="p-3 text-xs flex flex-col gap-1">
                        <span className="font-semibold text-primary">{source}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">↓ {e.type}</span>
                        <span className="font-semibold">{target}</span>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Document Explorer</h2>
          <p className="text-muted-foreground text-sm mt-1">Search, filter, and inspect indexed technical knowledge.</p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search documents..."
              className="pl-8"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 overflow-y-auto pb-4">
        {filteredDocs.map((doc) => (
          <Card key={doc.id} className="cursor-pointer hover:border-primary transition-colors flex flex-col" onClick={() => setSelectedDoc(doc)}>
            <CardHeader className="pb-3 flex-row items-start justify-between space-y-0">
              <div className="space-y-1">
                <CardTitle className="text-base line-clamp-1">{doc.metadata.filename}</CardTitle>
                <CardDescription className="text-xs">{doc.metadata.type}</CardDescription>
              </div>
              <Badge variant={doc.status === "Indexed" ? "default" : "secondary"} className="text-[10px] h-5 px-1.5 ml-2 shrink-0">
                {doc.metadata.version}
              </Badge>
            </CardHeader>
            <CardContent className="mt-auto">
              <div className="flex flex-wrap gap-1.5 mb-4">
                {doc.technologies.slice(0, 3).map((tech) => (
                  <span key={tech} className="text-xs px-2 py-0.5 bg-muted rounded-md text-muted-foreground">{tech}</span>
                ))}
                {doc.technologies.length > 3 && (
                  <span className="text-xs px-2 py-0.5 bg-muted rounded-md text-muted-foreground">+{doc.technologies.length - 3}</span>
                )}
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground border-t pt-3">
                <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {doc.pages} pages</span>
                <span>Updated: {doc.metadata.indexed_date}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
