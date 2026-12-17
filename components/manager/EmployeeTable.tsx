import React from "react"

import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useRouter } from "next/navigation"
import { Employee } from "@/types"
import { Button } from "../ui/button"

const EmployeeTable = ({ data }: { data: Employee[] }) => {
  const router = useRouter()
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Department</TableHead>
          <TableHead>Role</TableHead>
          <TableHead className="text-right">Action</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {data.length == 0 ? (
          <TableRow>
            <TableCell
              colSpan={5}
              className="h-24 text-center text-muted-foreground"
            >
              No data available
            </TableCell>
          </TableRow>
        ) : (
          data.map((employee) => (
            <TableRow
              key={employee.id}
              className="cursor-pointer"
              onClick={() => router.push(`/employee/${employee.id}`)}
            >
              <TableCell className="font-medium">{employee.name}</TableCell>

              <TableCell className="text-muted-foreground">
                {employee.email}
              </TableCell>

              <TableCell>{employee.department}</TableCell>

              <TableCell>
                <Badge variant="secondary">{employee.role}</Badge>
              </TableCell>

              <TableCell className="text-right">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    router.push(`/employee/${employee.id}`)
                  }}
                >
                  View details
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}

export default EmployeeTable
