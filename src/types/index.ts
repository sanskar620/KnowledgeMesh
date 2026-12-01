export type DocumentType = "Technical PDF" | "Manual" | "Architecture Document" | "API Documentation" | "Research Paper";

export interface DocumentMetadata {
  filename: string;
  version: string;
  source: string;
  type: DocumentType;
  indexed_date: string;
}

export interface Document {
  id: string;
  metadata: DocumentMetadata;
  pages: number;
  technologies: string[];
  status: "Indexed" | "Processing" | "Failed";
}

export interface SearchQuery {
  query: string;
  filters?: {
    document_type?: string[];
    project?: string[];
    technology?: string[];
  };
  mode: "Hybrid" | "Vector" | "Graph";
}

export interface Citation {
  id: string;
  document_id: string;
  document_name: string;
  page: number;
  section: string;
  text: string;
  entities: string[];
}

export interface Evidence {
  citations: Citation[];
  graph_relationships: Relationship[];
}

export interface SearchResult {
  answer: string;
  evidence: Evidence;
  confidence: "High" | "Medium" | "Low";
}

export type EntityType = "Technology" | "Framework/Library" | "Service/Component" | "Organization/Team" | "Document" | "Concept" | "Version/Standard";

export interface GraphNode {
  id: string;
  label: string;
  type: EntityType;
  description?: string;
}

export interface Relationship {
  source: string;
  target: string;
  type: "USES" | "DEPENDS_ON" | "DESCRIBES" | "ALTERNATIVE_TO" | "BUILT_WITH";
}

export interface Technology {
  id: string;
  name: string;
  overview: string;
  related_concepts: string[];
  used_by: string[];
  depends_on: string[];
  alternatives: string[];
  documents: string[];
  versions: string[];
}

export interface HealthStatus {
  api: "Connected" | "Disconnected";
  pinecone: "Connected" | "Disconnected";
  neo4j: "Connected" | "Disconnected";
  llm: "Connected" | "Disconnected";
}

export interface TraceStage {
  name: string;
  status: "Complete" | "Running" | "Failed";
  latency_ms?: number;
  summary: string;
  details?: any;
}
