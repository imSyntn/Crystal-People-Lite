"use client"

import { cn } from "cn"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "@/schema/auth.schema"
import z from "zod"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { User } from "@/types"
import { useUser } from "./providers/user-provider"
import { Check, Copy, Eye, EyeOff } from "lucide-react"

interface DataType {
  message: string
  user?: User
  errors?: {
    email?: string[]
    password?: string[]
    root?: string[]
  }
}

function getDashboardPath(user: User) {
  return user.role === "manager" ? "/manager" : `/employee/${user.id}`
}

const demoAccounts = [
  {
    role: "Manager",
    email: "manager@crystal.test",
    password: "Manager@123",
  },
  {
    role: "Employee",
    email: "rahul@crystal.test",
    password: "Employee@123",
  },
]

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm({
    resolver: zodResolver(loginSchema),
  })
  const [showDemo, setShowDemo] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const copyText = async (value: string, key: string) => {
    await navigator.clipboard.writeText(value)
    setCopied(key)
    setTimeout(() => setCopied(null), 1500)
  }
  const router = useRouter()
  const { user, setUser } = useUser()

  useEffect(() => {
    if (user) {
      router.replace(getDashboardPath(user))
    }
  }, [user, router])

  const submitHandler = async (e: z.infer<typeof loginSchema>) => {
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(e),
      })

      const result: DataType = await res.json()

      if (!res.ok) {
        if (result.errors?.email?.[0]) {
          setError("email", {
            message: result.errors.email[0],
          })
        }

        if (result.errors?.password?.[0]) {
          setError("password", {
            message: result.errors.password[0],
          })
        }

        if (result.errors?.root?.[0]) {
          setError("root", {
            message: result.errors.root[0],
          })
        } else if (!result.errors && result.message) {
          setError("root", {
            message: result.message,
          })
        }

        return
      }

      if (result.user) {
        setUser(result.user)
        router.push(getDashboardPath(result.user))
      }
    } catch (error: any) {
      setError("root", {
        message: "Something went wrong.",
      })
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(submitHandler)}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input placeholder="m@example.com" {...register("email")} />
                {errors?.email && (
                  <p className="text-destructive">{errors?.email?.message}</p>
                )}
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  {...register("password")}
                />
                {errors?.password && (
                  <p className="text-destructive">
                    {errors?.password?.message}
                  </p>
                )}
              </Field>
              {errors?.root && (
                <p className="text-destructive">{errors?.root?.message}</p>
              )}
              <Field>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 w-full text-xs"
                  onClick={() => setShowDemo(!showDemo)}
                >
                  {showDemo ? (
                    <EyeOff className="size-3.5" />
                  ) : (
                    <Eye className="size-3.5" />
                  )}
                  {showDemo ? "Hide demo credentials" : "Show demo credentials"}
                </Button>

                {showDemo && (
                  <div className="space-y-2 rounded-md border p-3">
                    {demoAccounts.map((account) => (
                      <div key={account.role} className="space-y-1.5">
                        <p className="text-xs font-semibold">{account.role}</p>

                        {(["email", "password"] as const).map((field) => {
                          const value = account[field]
                          const key = `${account.role}-${field}`

                          return (
                            <div
                              key={field}
                              className="flex items-center justify-between gap-2 rounded bg-muted/60 px-2 py-1.5"
                            >
                              <div className="min-w-0">
                                <p className="text-[10px] text-muted-foreground capitalize">
                                  {field}
                                </p>
                                <p className="truncate text-xs">{value}</p>
                              </div>

                              <Button
                                type="button"
                                size="icon"
                                variant="ghost"
                                className="size-6 shrink-0"
                                onClick={() => copyText(value, key)}
                              >
                                {copied === key ? (
                                  <Check className="size-3" />
                                ) : (
                                  <Copy className="size-3" />
                                )}
                              </Button>
                            </div>
                          )
                        })}
                      </div>
                    ))}
                  </div>
                )}
              </Field>
              <Field>
                <Button type="submit" disabled={isSubmitting}>
                  Login
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
