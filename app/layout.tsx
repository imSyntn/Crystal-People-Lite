import { Geist, Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { cn } from "@/lib/utils"
import { UserProvider } from "@/components/providers/user-provider"
import Header from "@/components/Header"
import { getSession } from "@/lib/session"
import { User } from "@/types"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await getSession()
  const initialUser: User | null = session
    ? {
        id: session.userId,
        name: session.name,
        email: session.email,
        role: session.role,
      }
    : null

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <ThemeProvider>
          <UserProvider initialUser={initialUser}>
            <div className="flex min-h-svh flex-col">
              <Header />
              <main className="flex flex-1 flex-col">{children}</main>
            </div>
          </UserProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
