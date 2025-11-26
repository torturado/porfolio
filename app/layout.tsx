import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "kizp",
  description: "Personal portfolio showcasing projects and creative work",
  keywords: ["portfolio", "developer", "projects", "kizp"],
  authors: [{ name: "kizp" }],
  openGraph: {
    title: "kizp",
    description: "(^_-)db(-_^)",
    images: ["/avatar.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "kizp",
    description: "(^_-)db(-_^)",
    images: ["/avatar.jpg"],
    creator: "@rearmar",
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
