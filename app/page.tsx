"use client";

import { useState } from "react";
import { mockEmployees } from "@/data/mockData";
import { Employee } from "@/types/employee";
import Sidebar from "@/components/Sidebar";
import ChartPanel from "@/components/ChartPanel";
import DataTable from "@/components/DataTable";
import AnalyticsPanel from "@/components/AnalyticsPanel";
import ExcelUploadTable from "@/components/ExcelUploadTable";
import EditorPanel from "@/components/EditorPanel";

const menus = [
    { id: "dashboard", icon: "📊", label: "대시보드" },
    { id: "employees", icon: "👥", label: "직원 관리" },
    { id: "analytics", icon: "📈", label: "분석" },
    { id: "upload", icon: "📂", label: "엑셀 업로드" },
    { id: "editor", icon: "✏️", label: "에디터" }, // ← 추가
];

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

    const currentMenu = menus.find((m) => m.id === activeTab);

    return (
        <div className="flex min-h-screen">
            {/* 사이드바 */}
            <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

            {/* 오른쪽 전체 영역 */}
            <div className="ml-56 flex-1 flex flex-col">

                {/* ── 상단 헤더 ── */}
                <header className="sticky top-0 z-20 bg-white border-b border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between px-8 h-16">

                        {/* 현재 페이지 타이틀 */}
                        <div className="flex items-center gap-2">
                            <span className="text-xl">{currentMenu?.icon}</span>
                            <span className="text-base font-semibold text-slate-700">
                {currentMenu?.label}
              </span>
                        </div>

                        {/* 상단 탭 메뉴 */}
                        <nav className="flex items-center gap-1">
                            {menus.map((menu) => (
                                <button
                                    key={menu.id}
                                    onClick={() => setActiveTab(menu.id)}
                                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                        activeTab === menu.id
                                            ? "bg-indigo-600 text-white shadow"
                                            : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                                    }`}
                                >
                                    <span>{menu.icon}</span>
                                    <span>{menu.label}</span>
                                </button>
                            ))}
                        </nav>

                        {/* 우측 사용자 정보 */}
                        <div className="flex items-center gap-3">
                            <div className="text-right">
                                <p className="text-xs font-semibold text-slate-700">관리자</p>
                                <p className="text-xs text-slate-400">admin@infomind.co.kr</p>
                            </div>
                            <div className="w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                A
                            </div>
                        </div>
                    </div>
                </header>

                {/* ── 콘텐츠 영역 ── */}
                <main className="flex-1 p-8">

                    {/* 대시보드 탭 */}
                    {activeTab === "dashboard" && (
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">📊 대시보드</h2>
                                <p className="text-slate-500 text-sm mt-1">전체 현황을 한눈에 확인하세요</p>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[
                                    { label: "전체 직원", value: `${stats.total}명`, color: "bg-indigo-500" },
                                    { label: "재직 중", value: `${stats.active}명`, color: "bg-emerald-500" },
                                    { label: "평균 급여", value: `${stats.avgSalary}만원`, color: "bg-sky-500" },
                                    { label: "평균 성과", value: `${stats.avgPerformance}점`, color: "bg-amber-500" },
                                ].map((card) => (
                                    <div
                                        key={card.label}
                                        className="bg-white rounded-2xl shadow-lg p-5 flex items-center gap-4"
                                    >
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

                    {/* 엑셀 업로드 탭 */}
                    {activeTab === "upload" && (
                        <ExcelUploadTable />
                    )}
                    {/* 에디터 탭 */}
                    {activeTab === "editor" && (
                        <EditorPanel />
                    )}
                </main>
            </div>
        </div>
    );
}