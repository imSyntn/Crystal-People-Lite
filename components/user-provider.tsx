"use client"

import { User } from "@/types"
import React, { createContext, useContext, useEffect, useState } from "react"

interface ContextType {
  user: User | null
  setUser: React.Dispatch<React.SetStateAction<User | null>>
}

const UserContext = createContext<ContextType | null>(null)

export const UserProvider = ({
  children,
  initialUser = null,
}: {
  children: React.ReactNode
  initialUser?: User | null
}) => {
  const [user, setUser] = useState<User | null>(initialUser)

  useEffect(() => {
    setUser(initialUser)
  }, [initialUser])

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => {
  const context = useContext(UserContext)

  if (!context) {
    throw new Error("useUser must be used within a UserProvider")
  }

  return context
}
