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
          <TableHead className="px-4">Name</TableHead>
          <TableHead className="px-4">Email</TableHead>
          <TableHead className="px-4">Department</TableHead>
          <TableHead className="px-4">Role</TableHead>
          <TableHead className="px-4 text-right">Action</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {data.length == 0 ? (
          <TableRow>
            <TableCell
              colSpan={5}
              className="h-24 px-4 text-center text-muted-foreground"
            >
              No data available
            </TableCell>
          </TableRow>
        ) : (
          data.map((employee) => (
            <TableRow key={employee.id}>
              <TableCell className="px-4 font-medium">
                {employee.name}
              </TableCell>

              <TableCell className="px-4 text-muted-foreground">
                {employee.email}
              </TableCell>

              <TableCell className="px-4">{employee.department}</TableCell>

              <TableCell className="px-4">
                <Badge variant="secondary">{employee.role}</Badge>
              </TableCell>

              <TableCell className="px-4 text-right">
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
