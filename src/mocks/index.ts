import type { Document, GraphNode, Relationship, Technology, SearchResult } from "../types";

export const MOCK_DOCUMENTS: Document[] = [
  {
    id: "doc-1",
    metadata: {
      filename: "Architecture_Overview.pdf",
      version: "v2.1",
      source: "Internal Wiki",
      type: "Architecture Document",
      indexed_date: "2026-09-14",
    },
    pages: 42,
    technologies: ["PostgreSQL", "FastAPI", "React"],
    status: "Indexed",
  },
  {
    id: "doc-2",
    metadata: {
      filename: "Database_Design.pdf",
      version: "v1.0",
      source: "Engineering Docs",
      type: "Technical PDF",
      indexed_date: "2026-09-10",
    },
    pages: 15,
    technologies: ["PostgreSQL", "Redis"],
    status: "Indexed",
  },
  {
    id: "doc-3",
    metadata: {
      filename: "API_Reference.pdf",
      version: "v3.4",
      source: "API Gateway",
      type: "API Documentation",
      indexed_date: "2026-09-20",
    },
    pages: 120,
    technologies: ["FastAPI", "Python", "GraphQL"],
    status: "Indexed",
  }
];

export const MOCK_NODES: GraphNode[] = [
  { id: "tech-fastapi", label: "FastAPI", type: "Technology", description: "Modern, fast web framework for building APIs with Python." },
  { id: "tech-python", label: "Python", type: "Language", description: "Programming language." } as any,
  { id: "tech-postgresql", label: "PostgreSQL", type: "Technology", description: "Open source object-relational database." },
  { id: "svc-a", label: "Service A", type: "Service/Component" },
  { id: "svc-auth", label: "Authentication Service", type: "Service/Component" },
  { id: "doc-arch", label: "Architecture_Overview.pdf", type: "Document" },
  { id: "tech-flask", label: "Flask", type: "Technology" }
];

export const MOCK_EDGES: Relationship[] = [
  { source: "tech-fastapi", target: "tech-python", type: "USES" },
  { source: "svc-a", target: "tech-postgresql", type: "USES" },
  { source: "svc-a", target: "tech-fastapi", type: "BUILT_WITH" },
  { source: "svc-auth", target: "tech-postgresql", type: "USES" },
  { source: "svc-a", target: "svc-auth", type: "DEPENDS_ON" },
  { source: "doc-arch", target: "svc-a", type: "DESCRIBES" },
  { source: "tech-fastapi", target: "tech-flask", type: "ALTERNATIVE_TO" }
];

export const MOCK_TECHNOLOGY_POSTGRESQL: Technology = {
  id: "tech-postgresql",
  name: "PostgreSQL",
  overview: "An advanced, enterprise-class, and open-source relational database system.",
  related_concepts: ["Relational Database", "ACID", "SQL"],
  used_by: ["Service A", "Authentication Service"],
  depends_on: [],
  alternatives: ["MySQL", "MongoDB"],
  documents: ["Architecture_Overview.pdf", "Database_Design.pdf"],
  versions: ["13", "14", "15"]
};

export const MOCK_SEARCH_RESULT: SearchResult = {
  answer: "Service A uses **PostgreSQL** as its primary database and is built with **FastAPI**. It also depends on the **Authentication Service** which similarly relies on PostgreSQL for user data storage.",
  confidence: "High",
  evidence: {
    citations: [
      {
        id: "cit-1",
        document_id: "doc-1",
        document_name: "Architecture_Overview.pdf",
        page: 12,
        section: "Database Architecture",
        text: "Service A connects to the central PostgreSQL cluster for transactional data...",
        entities: ["Service A", "PostgreSQL"]
      },
      {
        id: "cit-2",
        document_id: "doc-3",
        document_name: "API_Reference.pdf",
        page: 5,
        section: "Framework Overview",
        text: "The API is powered by FastAPI, leveraging Python's async capabilities...",
        entities: ["FastAPI", "Python"]
      }
    ],
    graph_relationships: [
      { source: "svc-a", target: "tech-postgresql", type: "USES" },
      { source: "svc-a", target: "tech-fastapi", type: "BUILT_WITH" },
      { source: "svc-a", target: "svc-auth", type: "DEPENDS_ON" }
    ]
  }
};
