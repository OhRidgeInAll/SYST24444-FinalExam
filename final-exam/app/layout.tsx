import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: "Final Exam",
    template: "%s | Final Exam",
  },
  description: "SYST24444 Final Exam app.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", inter.variable, fontMono.variable)}
    >
      <body className="min-h-svh bg-background font-sans text-foreground">
        <ThemeProvider>
          <div className="flex min-h-svh flex-col justify-between">
            <div>
              <Header />
              <main className="container mx-auto max-w-4xl px-4">
                {children}
              </main>
            </div>
            <Footer name="Garrett Holland" year={new Date().getFullYear()} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
