import { Employee } from "@/types/employee";

export const mockEmployees: Employee[] = [
    { id: 1, name: "김민준", department: "개발팀", position: "시니어 개발자", salary: 6500000, startDate: "2020-03-15", status: "active", performance: 92 },
    { id: 2, name: "이서연", department: "디자인팀", position: "UX 디자이너", salary: 5800000, startDate: "2021-07-01", status: "active", performance: 88 },
    { id: 3, name: "박지호", department: "마케팅팀", position: "마케터", salary: 4500000, startDate: "2019-11-20", status: "vacation", performance: 75 },
    { id: 4, name: "최예진", department: "개발팀", position: "주니어 개발자", salary: 4000000, startDate: "2023-01-10", status: "active", performance: 80 }
]