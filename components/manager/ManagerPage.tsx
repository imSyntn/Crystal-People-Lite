"use client"

import { Employee } from "@/types"
import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import EmployeeTable from "./EmployeeTable"

interface EmployeeResponse {
  data: Employee[]
}

const ManagerPage = () => {
  const [data, setData] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true)
      setError("")

      const res = await fetch("/api/employee")
      const result: EmployeeResponse = await res.json()

      if (!res.ok) throw new Error("Failed to fetch employees.")

      setData(result.data)
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchEmployees()
  }, [fetchEmployees])

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight">Manager Dashboard</h1>

      <Card>
        <CardHeader>
          <CardTitle>Employees</CardTitle>
          <CardDescription>
            {data.length} employees registered in your organization.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {loading && (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="flex flex-col items-center gap-3 py-10">
              <p className="text-sm text-destructive">{error}</p>
              <Button variant="outline" onClick={fetchEmployees}>
                Try again
              </Button>
            </div>
          )}

          {!loading && !error && (
            <div className="rounded-md border">
              <EmployeeTable data={data} />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default ManagerPage
