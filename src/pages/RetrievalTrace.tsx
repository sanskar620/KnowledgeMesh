import { useEffect, useState } from "react"
import { Activity, CheckCircle, Database, GitMerge, Network, Cpu, FileCheck } from "lucide-react"
import { apiClient } from "../api/client"
import type { TraceStage } from "../types"
import { Card, CardContent } from "../components/ui/card"

const iconForStage = (name: string) => {
  if (name.includes("Analyzer")) return <Cpu className="w-5 h-5 text-blue-500" />
  if (name.includes("Vector")) return <Database className="w-5 h-5 text-indigo-500" />
  if (name.includes("Graph")) return <Network className="w-5 h-5 text-emerald-500" />
  if (name.includes("Fusion")) return <GitMerge className="w-5 h-5 text-purple-500" />
  if (name.includes("Generator")) return <Activity className="w-5 h-5 text-amber-500" />
  if (name.includes("Validator")) return <FileCheck className="w-5 h-5 text-green-500" />
  return <CheckCircle className="w-5 h-5" />
}

export default function RetrievalTrace() {
  const [trace, setTrace] = useState<TraceStage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiClient.getTrace().then((res) => {
      setTrace(res)
      setLoading(false)
    })
  }, [])

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto py-6">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight">Retrieval Trace</h2>
        <p className="text-muted-foreground mt-2">Inspect the multi-agent pipeline and retrieval decisions.</p>
      </div>

      <div className="bg-muted/30 p-4 rounded-lg border mb-8 text-center font-medium">
        Query: "Which services use PostgreSQL and what frameworks are they built with?"
      </div>

      {loading ? (
        <div className="flex justify-center p-12"><Activity className="w-8 h-8 animate-spin text-primary" /></div>
      ) : (
        <div className="relative border-l-2 border-primary/20 ml-6 md:ml-[50%] space-y-8 pb-12">
          {trace.map((stage, index) => {
            const isLeft = index % 2 === 0
            return (
              <div key={stage.name} className={`relative flex items-center ${isLeft ? "md:flex-row-reverse md:mr-[50%] md:pr-8" : "md:ml-0 md:pl-8"}`}>
                {/* Timeline dot */}
                <div className={`absolute w-10 h-10 rounded-full bg-background border-4 border-primary/20 flex items-center justify-center -left-[21px] md:left-auto ${isLeft ? "md:-right-[21px]" : "md:-left-[21px]"}`}>
                  {iconForStage(stage.name)}
                </div>

                {/* Card content */}
                <Card className={`w-full md:w-[400px] ml-8 md:ml-0 hover:border-primary/50 transition-colors ${isLeft ? "mr-0 md:mr-8" : ""}`}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-foreground">{stage.name}</h4>
                      <span className="text-xs font-mono bg-muted px-2 py-1 rounded text-muted-foreground">{stage.latency_ms} ms</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{stage.summary}</p>
                    <div className="mt-3 flex items-center gap-1 text-xs text-green-600 font-medium bg-green-500/10 w-fit px-2 py-0.5 rounded">
                      <CheckCircle className="w-3 h-3" /> {stage.status}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
