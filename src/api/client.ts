import type { Document, GraphNode, HealthStatus, Relationship, SearchQuery, SearchResult, Technology, TraceStage } from "../types";
import { MOCK_DOCUMENTS, MOCK_EDGES, MOCK_NODES, MOCK_SEARCH_RESULT, MOCK_TECHNOLOGY_POSTGRESQL } from "../mocks";

const API_DELAY = 800; // simulate network latency

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const apiClient = {
  async getDocuments(): Promise<Document[]> {
    await delay(API_DELAY);
    return MOCK_DOCUMENTS;
  },

  async getDocument(id: string): Promise<Document | undefined> {
    await delay(API_DELAY);
    return MOCK_DOCUMENTS.find(d => d.id === id);
  },

  async search(query: SearchQuery): Promise<SearchResult> {
    await delay(API_DELAY + 400); // little longer for generation
    if (query.query.trim() === "") throw new Error("Query cannot be empty");
    // Return mock regardless of query for now, since it's frontend-only
    return MOCK_SEARCH_RESULT;
  },

  async getGraph(): Promise<{ nodes: GraphNode[], edges: Relationship[] }> {
    await delay(API_DELAY);
    return { nodes: MOCK_NODES, edges: MOCK_EDGES };
  },

  async getTechnology(_id: string): Promise<Technology> {
    await delay(API_DELAY);
    return MOCK_TECHNOLOGY_POSTGRESQL;
  },

  async getHealth(): Promise<HealthStatus> {
    await delay(API_DELAY);
    return {
      api: "Connected",
      pinecone: "Connected",
      neo4j: "Connected",
      llm: "Connected"
    };
  },

  async getTrace(): Promise<TraceStage[]> {
    await delay(API_DELAY);
    return [
      { name: "Query Analyzer", status: "Complete", latency_ms: 12, summary: "Parsed query, identified entities." },
      { name: "Vector Search", status: "Complete", latency_ms: 45, summary: "Found 8 relevant chunks in Pinecone." },
      { name: "Graph Search", status: "Complete", latency_ms: 28, summary: "Traversed Neo4j, found 3 entities, 7 relationships." },
      { name: "Context Fusion", status: "Complete", latency_ms: 5, summary: "Combined vector and graph context." },
      { name: "Answer Generator", status: "Complete", latency_ms: 850, summary: "LLM generated answer based on context." },
      { name: "Evidence Validator", status: "Complete", latency_ms: 120, summary: "8/8 claims grounded in evidence." }
    ];
  }
};
