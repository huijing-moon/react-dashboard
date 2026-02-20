"use client";

import { useState } from "react";
import { mockEmployees } from "@/data/mockData";
import { Employee } from "@/types/employee";
import Sidebar from "@/components/Sidebar";
import ChartPanel from "@/components/ChartPanel";
import DataTable from "@/components/DataTable";
import AnalyticsPanel from "@/components/AnalyticsPanel";

export default function Home() {
    const [activeTab, setActiveTab] = useState("dashboard");
    const [employees, setEmployees] = useState<Employee[]>(mockEmployees);

    const stats = {
        total: employees.length,
        active: employees.filter((e) => e.status === "active").length,
        avgSalary: Math.round(
            employees.reduce((s, e) => s + e.salary, 0) / employees.length / 10000
        ),
        avgPerformance: Math.round(
            employees.reduce((s, e) => s + e.performance, 0) / employees.length
        ),
    };

    return (
        <div className="flex min-h-screen">
            {/* 사이드바 */}
            <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

            {/* 메인 콘텐츠 */}
            <main className="ml-56 flex-1 p-8">
                {/* 대시보드 탭 */}
                {activeTab === "dashboard" && (
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">📊 대시보드</h2>
                            <p className="text-slate-500 text-sm mt-1">전체 현황을 한눈에 확인하세요</p>
                        </div>

                        {/* 통계 카드 */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: "전체 직원", value: `${stats.total}명`, color: "bg-indigo-500" },
                                { label: "재직 중", value: `${stats.active}명`, color: "bg-emerald-500" },
                                { label: "평균 급여", value: `${stats.avgSalary}만원`, color: "bg-sky-500" },
                                { label: "평균 성과", value: `${stats.avgPerformance}점`, color: "bg-amber-500" },
                            ].map((card) => (
                                <div key={card.label} className="bg-white rounded-2xl shadow-lg p-5 flex items-center gap-4">
                                    <div className={`w-12 h-12 ${card.color} rounded-xl flex items-center justify-center text-white text-xl font-bold`}>
                                        {card.value[0]}
                                    </div>
                                    <div>
                                        <p className="text-slate-400 text-xs">{card.label}</p>
                                        <p className="text-slate-800 text-lg font-bold">{card.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* 차트 */}
                        <ChartPanel data={employees} />
                    </div>
                )}

                {/* 직원 관리 탭 */}
                {activeTab === "employees" && (
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">👥 직원 관리</h2>
                            <p className="text-slate-500 text-sm mt-1">직원 정보를 추가·수정·삭제하세요</p>
                        </div>
                        <DataTable data={employees} onDataChange={setEmployees} />
                    </div>
                )}

                {/* 분석 탭 */}
                {activeTab === "analytics" && (
                    <AnalyticsPanel data={employees} />
                )}
            </main>
        </div>
    );
}