"use client"

import { useRouter } from "next/navigation"
import { Button } from "./ui/button"
import { useUser } from "./providers/user-provider"
import Link from "next/link"

const Header = () => {
  const { user, setUser } = useUser()
  const router = useRouter()

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" })
    setUser(null)
    router.push("/")
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link className="text-lg font-bold tracking-tight" href="/">
          Crystal People
        </Link>

        {user && (
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-muted-foreground sm:block">
              Welcome, {user.name}
            </span>

            <Button variant="destructive" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
