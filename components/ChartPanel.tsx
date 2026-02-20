"use client";

import {
    BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip,
    Legend, ResponsiveContainer,
} from "recharts";
import { Employee } from "@/types/employee";

interface ChartPanelProps {
    data: Employee[];
}

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4"];

export default function ChartPanel({ data }: ChartPanelProps) {
    // 부서별 평균 급여 계산
    const deptSalary = Object.values(
        data.reduce((acc, emp) => {
            if (!acc[emp.department]) {
                acc[emp.department] = { dept: emp.department, total: 0, count: 0 };
            }
            acc[emp.department].total += emp.salary;
            acc[emp.department].count += 1;
            return acc;
        }, {} as Record<string, { dept: string; total: number; count: number }>)
    ).map((d) => ({
        name: d.dept,
        avgSalary: Math.round(d.total / d.count / 10000),
    }));

    // 재직 상태별 인원 계산
    const statusMap: Record<string, string> = {
        active: "재직",
        inactive: "퇴직",
        vacation: "휴가",
    };
    const statusData = Object.entries(
        data.reduce((acc, emp) => {
            acc[emp.status] = (acc[emp.status] || 0) + 1;
            return acc;
        }, {} as Record<string, number>)
    ).map(([status, count]) => ({ name: statusMap[status], value: count }));

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 부서별 평균 급여 막대 차트 */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-base font-semibold text-gray-700 mb-4">
                    부서별 평균 급여 (만원)
                </h3>
                <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={deptSalary}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip formatter={(v: number) => [`${v}만원`, "평균 급여"]} />
                        <Bar dataKey="avgSalary" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* 재직 상태 파이 차트 */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-base font-semibold text-gray-700 mb-4">
                    재직 상태 현황
                </h3>
                <ResponsiveContainer width="100%" height={240}>
                    <PieChart>
                        <Pie
                            data={statusData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={90}
                            paddingAngle={4}
                            dataKey="value"
                            label={({ name, value }) => `${name} (${value}명)`}
                        >
                            {statusData.map((_, i) => (
                                <Cell key={i} fill={COLORS[i % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}