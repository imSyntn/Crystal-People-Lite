export interface User {
  id: string
  name: string
  email: string
  role: "employee" | "manager"
}

export interface Employee {
  id: string
  name: string
  email: string
  department: string
  created_at: string
  role: "manager" | "employee"
}

export interface Review {
  id: string
  review_month: string
  output_quality: number
  attendance: number
  teamwork: number
  comment: string
  created_at: string
}

export interface EmployeeReviewesData extends Employee {
  reviews: Review[]
}
