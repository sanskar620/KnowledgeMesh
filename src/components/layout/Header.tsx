import { Moon, Sun } from "lucide-react"
import { useTheme } from "../ThemeProvider"
import { Button } from "../ui/button"

export function Header() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="h-16 border-b flex items-center justify-between px-6 bg-background">
      <div className="flex items-center gap-4">
        {/* Placeholder for Breadcrumbs or Page Title if needed */}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm">
          <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
          <span className="text-muted-foreground">Demo / Not Connected</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle theme"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>
      </div>
    </header>
  )
}
