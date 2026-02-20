export interface Employee {
    id: number;
    name: string;
    department: string;
    position: string;
    salary: number;
    startDate: string;
    status: "active" | "inactive" | "vacation";
    performance: number; // 0~100
}