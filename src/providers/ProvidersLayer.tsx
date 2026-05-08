import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "@libs/queryClient"
import { ThemeProvider } from "./ThemeProvider"
import { PreviewProvider } from "./PreviewProvider"

export const ProvidersLayer = ({ children }: { children: React.ReactNode }) => {
    return (
        <QueryClientProvider client={queryClient}>
            <PreviewProvider>
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </PreviewProvider>
        </QueryClientProvider>
    )
}
