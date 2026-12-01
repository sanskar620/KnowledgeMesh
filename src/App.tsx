import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { ThemeProvider } from "./components/ThemeProvider"
import { Layout } from "./components/layout/Layout"

// Pages
import Dashboard from "./pages/Dashboard"
import KnowledgeSearch from "./pages/KnowledgeSearch"
import KnowledgeGraph from "./pages/KnowledgeGraph"
import DocumentExplorer from "./pages/DocumentExplorer"
import TechnicalIntelligence from "./pages/TechnicalIntelligence"
import RetrievalTrace from "./pages/RetrievalTrace"
import WhatIf from "./pages/WhatIf"

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="search" element={<KnowledgeSearch />} />
            <Route path="graph" element={<KnowledgeGraph />} />
            <Route path="documents" element={<DocumentExplorer />} />
            <Route path="intelligence" element={<TechnicalIntelligence />} />
            <Route path="trace" element={<RetrievalTrace />} />
            <Route path="what-if" element={<WhatIf />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
