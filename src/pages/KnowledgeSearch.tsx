import { useState } from "react"
import { Search, Filter, BookOpen, AlertCircle, FileText } from "lucide-react"
import { Input } from "../components/ui/input"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { apiClient } from "../api/client"
import type { SearchResult, Citation } from "../types"

export default function KnowledgeSearch() {
  const [query, setQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [result, setResult] = useState<SearchResult | null>(null)
  const [selectedCitation, setSelectedCitation] = useState<Citation | null>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    setIsSearching(true)
    setSelectedCitation(null)
    try {
      const res = await apiClient.search({ query, mode: "Hybrid" })
      setResult(res)
    } catch (e) {
      console.error(e)
    } finally {
      setIsSearching(false)
    }
  }

  // Simple markdown bold parser for demo purposes
  const renderAnswer = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g)
    return (
      <p className="leading-relaxed">
        {parts.map((part, i) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={i} className="text-foreground">{part.slice(2, -2)}</strong>
          }
          return <span key={i}>{part}</span>
        })}
        {result?.evidence.citations.map((c, i) => (
          <span
            key={c.id}
            onClick={() => setSelectedCitation(c)}
            className="inline-flex items-center justify-center w-5 h-5 ml-1 text-xs font-bold text-primary-foreground bg-primary rounded-full cursor-pointer hover:bg-primary/80 transition-colors"
            title={c.document_name}
          >
            {i + 1}
          </span>
        ))}
      </p>
    )
  }

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex flex-col items-center justify-center py-8 space-y-4">
        <h2 className="text-3xl font-bold tracking-tight">Ask anything about your technical knowledge...</h2>
        <form onSubmit={handleSearch} className="w-full max-w-3xl flex gap-2 relative">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Which services use PostgreSQL and what frameworks are they built with?"
            className="h-12 text-base pl-4 pr-12 shadow-sm"
          />
          <Button type="submit" size="icon" className="absolute right-1 top-1 h-10 w-10" disabled={isSearching}>
            <Search className="h-5 w-5" />
          </Button>
        </form>
        <div className="flex gap-2">
          <Badge variant="outline" className="cursor-pointer hover:bg-accent"><Filter className="w-3 h-3 mr-1" /> Document Type</Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-accent"><Filter className="w-3 h-3 mr-1" /> Technology</Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-accent"><Filter className="w-3 h-3 mr-1" /> Project</Badge>
        </div>
      </div>

      {isSearching && (
        <div className="flex-1 flex flex-col items-center justify-center space-y-4 text-muted-foreground animate-pulse">
          <Search className="h-8 w-8 mb-2" />
          <p>Analyzing question...</p>
          <p>Traversing knowledge graph & vector space...</p>
        </div>
      )}

      {!isSearching && result && (
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
          {/* Answer Area */}
          <div className="lg:col-span-2 flex flex-col space-y-4 overflow-y-auto pr-2">
            <Card className="border-primary/20 shadow-md">
              <CardHeader className="pb-3 border-b bg-muted/30">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Answer
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-muted-foreground">
                  {renderAnswer(result.answer)}
                </div>
                <div className="mt-6 flex flex-wrap gap-2 items-center text-sm border-t pt-4">
                  <AlertCircle className="w-4 h-4 text-primary" />
                  <span className="font-medium">Evidence Grounding:</span>
                  <Badge variant="secondary">{result.evidence.citations.length} Sources</Badge>
                  <Badge variant="secondary">{result.evidence.graph_relationships.length} Graph Relationships</Badge>
                  <span className="text-muted-foreground ml-auto">Confidence: <span className="font-medium text-foreground">{result.confidence}</span></span>
                </div>
              </CardContent>
            </Card>

            <h3 className="text-lg font-semibold pt-4">Related Graph Entities</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Service A</Badge>
              <Badge>PostgreSQL</Badge>
              <Badge>FastAPI</Badge>
              <Badge>Authentication Service</Badge>
            </div>
          </div>

          {/* Evidence / Sources Area */}
          <div className="lg:col-span-1 border-l pl-6 overflow-y-auto flex flex-col space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Source Evidence
            </h3>

            {selectedCitation ? (
              <Card className="border-primary shadow-sm bg-primary/5">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-sm">{selectedCitation.document_name}</CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedCitation(null)} className="h-6 text-xs">Clear</Button>
                  </div>
                  <div className="text-xs text-muted-foreground">Page {selectedCitation.page} • Section: {selectedCitation.section}</div>
                </CardHeader>
                <CardContent>
                  <div className="bg-background border p-3 rounded-md text-sm font-mono text-muted-foreground">
                    "{selectedCitation.text}"
                  </div>
                  <div className="mt-4 flex gap-2 flex-wrap">
                    <span className="text-xs font-semibold w-full">Entities Found:</span>
                    {selectedCitation.entities.map((e) => (
                      <Badge key={e} variant="outline" className="text-[10px]">{e}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="text-sm text-muted-foreground p-4 bg-muted/30 rounded-md border border-dashed">
                Select a citation number in the answer to view detailed source evidence.
              </div>
            )}

            <div className="space-y-3 mt-4">
              <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">All Sources Used</h4>
              {result.evidence.citations.map((citation, index) => (
                <Card
                  key={citation.id}
                  className={`cursor-pointer transition-colors hover:border-primary ${selectedCitation?.id === citation.id ? "border-primary ring-1 ring-primary/20" : ""}`}
                  onClick={() => setSelectedCitation(citation)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {index + 1}
                      </div>
                      <div>
                        <div className="text-sm font-medium">{citation.document_name}</div>
                        <div className="text-xs text-muted-foreground">Page {citation.page}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
