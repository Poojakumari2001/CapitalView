import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/providers/theme-provider"
import { Sun, Moon } from "lucide-react"
import { useEffect } from "react"
export function Theme() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }
  return (
    <Button
      variant="secondary"
      className="cursor-pointer rounded-full"
      onClick={toggleTheme}
    >
      {theme === "light" ? (
        <Sun size={24} color="currentColor" strokeWidth={1.5} />
      ) : (
        <Moon size={24} color="currentColor" strokeWidth={1.5} />
      )}
    </Button>
  )
}

export default Theme
