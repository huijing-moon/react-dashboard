"use client";

import {
    LineChart, Line, RadarChart, Radar,
    PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    XAxis, YAxis, CartesianGrid, Tooltip,
    Legend, ResponsiveContainer,
} from "recharts";
import { Employee } from "@/types/employee";

interface AnalyticsPanelProps {
    data: Employee[];
}

export default function AnalyticsPanel({ data }: AnalyticsPanelProps) {
    // 부서별 성과 평균
    const deptPerformance = Object.values(
        data.reduce((acc, emp) => {
            if (!acc[emp.department]) {
                acc[emp.department] = { dept: emp.department, total: 0, count: 0 };
            }
            acc[emp.department].total += emp.performance;
            acc[emp.department].count += 1;
            return acc;
        }, {} as Record<string, { dept: string; total: number; count: number }>)
    ).map((d) => ({
        name: d.dept,
        성과: Math.round(d.total / d.count),
    }));

    // 급여 구간별 인원
    const salaryRange = [
        { range: "300만↓", count: data.filter((e) => e.salary < 3000000).length },
        { range: "300~450만", count: data.filter((e) => e.salary >= 3000000 && e.salary < 4500000).length },
        { range: "450~600만", count: data.filter((e) => e.salary >= 4500000 && e.salary < 6000000).length },
        { range: "600만↑", count: data.filter((e) => e.salary >= 6000000).length },
    ];

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800">📈 분석</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 부서별 성과 레이더 차트 */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-base font-semibold text-gray-700 mb-4">부서별 평균 성과</h3>
                    <ResponsiveContainer width="100%" height={260}>
                        <RadarChart data={deptPerformance}>
                            <PolarGrid />
                            <PolarAngleAxis dataKey="name" tick={{ fontSize: 12 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                            <Radar name="성과" dataKey="성과" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
                            <Legend />
                            <Tooltip />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>

                {/* 급여 구간별 인원 라인 차트 */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-base font-semibold text-gray-700 mb-4">급여 구간별 인원</h3>
                    <ResponsiveContainer width="100%" height={260}>
                        <LineChart data={salaryRange}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="range" tick={{ fontSize: 11 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip formatter={(v: number) => [`${v}명`, "인원"]} />
                            <Line
                                type="monotone"
                                dataKey="count"
                                stroke="#6366f1"
                                strokeWidth={2}
                                dot={{ fill: "#6366f1", r: 5 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* 개인별 성과 순위 */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-base font-semibold text-gray-700 mb-4">🏆 성과 TOP 5</h3>
                <div className="space-y-3">
                    {[...data]
                        .sort((a, b) => b.performance - a.performance)
                        .slice(0, 5)
                        .map((emp, i) => (
                            <div key={emp.id} className="flex items-center gap-4">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                    i === 0 ? "bg-yellow-400" : i === 1 ? "bg-slate-400" : i === 2 ? "bg-amber-600" : "bg-slate-200 text-slate-600"
                }`}>
                  {i + 1}
                </span>
                                <span className="w-20 text-sm font-medium text-slate-700">{emp.name}</span>
                                <span className="text-xs text-slate-400 w-16">{emp.department}</span>
                                <div className="flex-1 bg-slate-100 rounded-full h-2">
                                    <div
                                        className="bg-indigo-500 h-2 rounded-full transition-all"
                                        style={{ width: `${emp.performance}%` }}
                                    />
                                </div>
                                <span className="text-sm font-bold text-indigo-600 w-10 text-right">{emp.performance}점</span>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
}