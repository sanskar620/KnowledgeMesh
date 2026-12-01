import { useState, useEffect } from "react"
import { GitCompare, Box, BookOpen, Network, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import { apiClient } from "../api/client"
import type { Technology } from "../types"

export default function TechnicalIntelligence() {
  const [tech, setTech] = useState<Technology | null>(null)

  useEffect(() => {
    apiClient.getTechnology("tech-postgresql").then(setTech)
  }, [])

  if (!tech) {
    return (
      <div className="animate-pulse space-y-4 p-4">
        <div className="h-8 bg-muted w-1/4 rounded"></div>
        <div className="h-64 bg-muted w-full rounded"></div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col space-y-6 overflow-y-auto pb-6">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">Database</Badge>
            <Badge variant="outline">v15 Current</Badge>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">{tech.name}</h2>
          <p className="text-muted-foreground text-sm mt-2 max-w-2xl">{tech.overview}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><GitCompare className="w-4 h-4 mr-2" /> Compare</Button>
          <Button><Network className="w-4 h-4 mr-2" /> View in Graph</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Box className="w-5 h-5 text-primary" /> Architecture & Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Used By</h4>
                  <ul className="space-y-2">
                    {tech.used_by.map((u) => (
                      <li key={u} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        {u}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Alternatives</h4>
                  <ul className="space-y-2">
                    {tech.alternatives.map((a) => (
                      <li key={a} className="flex items-center gap-2 text-sm">
                        <GitCompare className="w-4 h-4 text-muted-foreground" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Technology Comparison</CardTitle>
              <CardDescription>Generated from indexed technical documentation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 rounded-tl-md">Feature</th>
                      <th className="px-4 py-3 text-primary font-bold">PostgreSQL</th>
                      <th className="px-4 py-3 rounded-tr-md">MongoDB</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-muted">
                      <td className="px-4 py-3 font-medium">Data Model</td>
                      <td className="px-4 py-3">Relational (ACID)</td>
                      <td className="px-4 py-3 text-muted-foreground">Document (JSON)</td>
                    </tr>
                    <tr className="border-b border-muted">
                      <td className="px-4 py-3 font-medium">Use Case</td>
                      <td className="px-4 py-3">Transactional, Complex queries</td>
                      <td className="px-4 py-3 text-muted-foreground">Flexible schema, Rapid dev</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium">Primary Services</td>
                      <td className="px-4 py-3">Auth, Service A</td>
                      <td className="px-4 py-3 text-muted-foreground">Logging, Analytics</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" /> Reference Docs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {tech.documents.map((d) => (
                  <li key={d} className="text-sm p-2 hover:bg-muted rounded-md cursor-pointer transition-colors border border-transparent hover:border-border">
                    <span className="text-primary font-medium">{d}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Suggested Queries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <Button variant="outline" className="justify-start text-xs h-auto py-2 whitespace-normal text-left">
                  Which services depend on {tech.name}?
                </Button>
                <Button variant="outline" className="justify-start text-xs h-auto py-2 whitespace-normal text-left">
                  Where is {tech.name} configured in the architecture?
                </Button>
                <Button variant="outline" className="justify-start text-xs h-auto py-2 whitespace-normal text-left">
                  What are the alternatives to {tech.name}?
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
