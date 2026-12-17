import React from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { EmployeeReviewesData } from "@/types"
import { useUser } from "../providers/user-provider"
import { useRouter } from "next/navigation"
import { Badge } from "../ui/badge"

const ProfileCard = ({ employee }: { employee: EmployeeReviewesData }) => {
  const { user } = useUser()
  const router = useRouter()
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <CardTitle>{employee.name}</CardTitle>
            <CardDescription>Employee Details</CardDescription>
          </div>

          {user?.role == "manager" && (
            <Button
              onClick={() => router.push(`/employee/${employee.id}/review`)}
            >
              Add Review
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Employee ID</p>
            <p className="text-sm font-medium">{employee.id}</p>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Email</p>
            <p className="text-sm font-medium">{employee.email}</p>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Department</p>
            <p className="text-sm font-medium">{employee.department}</p>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Role</p>
            <Badge variant="secondary" className="capitalize">
              {employee.role}
            </Badge>
          </div>

          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Joined On</p>
            <p className="text-sm font-medium">
              {new Date(employee.created_at).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default ProfileCard
