import type { Metadata } from "next"
import { ThemeProvider } from "./providers/providers"
import { ReduxProvider } from "@/lib/redux"
import "./globals.css"

export const metadata: Metadata = {
  title: "HRM Dashboard",
  description: "Mini HRM application dashboard",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ReduxProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  )
}