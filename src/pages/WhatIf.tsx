import { useState } from "react"
import { HelpCircle, ArrowRight, Play, Server, Database, GitMerge } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Badge } from "../components/ui/badge"

export default function WhatIf() {
  const [analyzing, setAnalyzing] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handleSimulate = () => {
    setAnalyzing(true)
    setShowResults(false)
    setTimeout(() => {
      setAnalyzing(false)
      setShowResults(true)
    }, 1500)
  }

  return (
    <div className="h-full flex flex-col space-y-6 overflow-y-auto pb-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <HelpCircle className="w-8 h-8 text-primary" />
          What-If Exploration
        </h2>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Simulate architectural changes and explore downstream impacts using the Knowledge Graph.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Simulation Scenario</CardTitle>
              <CardDescription>Define your architectural hypothetical.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Target Entity</label>
                <Input defaultValue="PostgreSQL" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Action</label>
                <select className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <option>Replace With Alternative</option>
                  <option>Remove Dependency</option>
                  <option>Upgrade Version</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Alternative Entity (Optional)</label>
                <Input defaultValue="MongoDB" />
              </div>
              <div className="pt-2">
                <Button onClick={handleSimulate} className="w-full" disabled={analyzing}>
                  {analyzing ? (
                    "Analyzing Graph..."
                  ) : (
                    <><Play className="w-4 h-4 mr-2" /> Run Simulation</>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Example Scenarios</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start text-xs text-left h-auto py-2 hover:bg-muted">Replace FastAPI with Express.js</Button>
              <Button variant="ghost" className="justify-start text-xs text-left h-auto py-2 hover:bg-muted">Upgrade PostgreSQL to v16</Button>
              <Button variant="ghost" className="justify-start text-xs text-left h-auto py-2 hover:bg-muted">Remove Authentication Service</Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          {!showResults && !analyzing && (
            <div className="h-full min-h-[400px] border border-dashed rounded-lg flex items-center justify-center text-muted-foreground bg-muted/10">
              Run a simulation to view impact analysis.
            </div>
          )}

          {analyzing && (
            <div className="h-full min-h-[400px] border rounded-lg flex flex-col items-center justify-center text-muted-foreground bg-muted/10">
              <GitMerge className="w-10 h-10 animate-bounce mb-4 text-primary" />
              <p>Traversing dependency graph...</p>
              <p className="text-xs">Calculating downstream impact for replacing PostgreSQL</p>
            </div>
          )}

          {showResults && (
            <div className="space-y-6">
              <Card className="border-destructive/30 shadow-md">
                <CardHeader className="bg-destructive/5 pb-4 border-b border-destructive/10">
                  <CardTitle className="text-destructive flex items-center gap-2">
                    Impact Analysis: High Risk
                  </CardTitle>
                  <CardDescription>
                    Replacing <span className="font-bold">PostgreSQL</span> with <span className="font-bold">MongoDB</span> impacts 2 core services and breaks 1 critical data consistency requirement.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <h4 className="font-semibold text-sm mb-3">Directly Impacted Services</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-md bg-background">
                      <div className="flex items-center gap-3">
                        <Server className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <div className="font-medium text-sm">Service A</div>
                          <div className="text-xs text-muted-foreground">Uses relational joins extensively.</div>
                        </div>
                      </div>
                      <Badge variant="destructive">Needs Rewrite</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-md bg-background">
                      <div className="flex items-center gap-3">
                        <Database className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <div className="font-medium text-sm">Authentication Service</div>
                          <div className="text-xs text-muted-foreground">Relies on ACID transactions for token revocation.</div>
                        </div>
                      </div>
                      <Badge variant="destructive">Critical Blocker</Badge>
                    </div>
                  </div>

                  <h4 className="font-semibold text-sm mb-3 mt-6">Relevant Documents to Review</h4>
                  <ul className="list-disc pl-5 text-sm space-y-1 text-primary">
                    <li className="cursor-pointer hover:underline">Database_Design.pdf (Section: Transactionality)</li>
                    <li className="cursor-pointer hover:underline">Architecture_Overview.pdf (Section: Data Layer)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Graph Delta Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center gap-4 py-8 bg-muted/20 rounded-md border border-dashed">
                    <div className="text-center p-3 border rounded-md bg-background">PostgreSQL</div>
                    <ArrowRight className="w-6 h-6 text-destructive" />
                    <div className="text-center p-3 border rounded-md bg-background border-destructive text-destructive line-through">Service A</div>
                    <ArrowRight className="w-6 h-6 text-primary" />
                    <div className="text-center p-3 border border-primary text-primary rounded-md bg-primary/10">MongoDB (Proposed)</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
