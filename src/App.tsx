import { ThemeProvider } from "@/components/theme-provider"
import { ModeToggle } from "./components/theme-toggle"

function App() {
    return (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <ModeToggle />
            <div className="dark:bg-slate-200 bg-slate-700">
                <h2>Hello World</h2>
            </div>
        </ThemeProvider>
    )
}

export default App
