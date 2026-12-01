import { NavLink } from "react-router-dom"
import { Search, Network, FileText, Activity, Layers, HelpCircle, Settings, User } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Knowledge Search", path: "/search", icon: Search },
  { name: "Knowledge Graph", path: "/graph", icon: Network },
  { name: "Document Explorer", path: "/documents", icon: FileText },
  { name: "Technical Intelligence", path: "/intelligence", icon: Layers },
  { name: "Retrieval Trace", path: "/trace", icon: Activity },
  { name: "What-If Exploration", path: "/what-if", icon: HelpCircle },
]

export function Sidebar() {
  return (
    <aside className="w-64 flex flex-col border-r bg-sidebar h-full text-sidebar-foreground">
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
        <NavLink to="/" className="font-bold text-lg tracking-tight flex items-center gap-2">
          <Network className="w-6 h-6 text-primary" />
          KnowledgeMesh
        </NavLink>
      </div>
      
      <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">Menu</div>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                isActive 
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" 
                  : "hover:bg-sidebar-accent/50 text-muted-foreground hover:text-sidebar-foreground"
              )
            }
          >
            <item.icon className="w-4 h-4" />
            {item.name}
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-sidebar-border space-y-1">
        <button className="flex w-full items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors">
          <Settings className="w-4 h-4" />
          Settings
        </button>
        <button className="flex w-full items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors">
          <User className="w-4 h-4" />
          Profile
        </button>
      </div>
    </aside>
  )
}
