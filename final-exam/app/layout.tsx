import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"
import Link from "next/link"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"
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
          <div className="flex min-h-svh flex-col">
            <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
                <Link
                  href="/"
                  className="text-base font-semibold tracking-tight"
                >
                  Final Exam
                </Link>
                <ThemeToggle />
              </div>
            </header>

            <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-10 sm:px-6 sm:py-14">
              {children}
            </main>

            <footer className="border-t">
              <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-6 text-sm text-muted-foreground sm:px-6">
                <p>© {new Date().getFullYear()} Final Exam</p>
                <p>Built with Next.js</p>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
