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
import { useEffect } from "react"
import { User } from "@/types"
import { useUser } from "./providers/user-provider"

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
