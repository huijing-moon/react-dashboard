"use client";

import { useState } from "react";
import { mockEmployees } from "@/data/mockData";
import { Employee } from "@/types/employee";
import DataTable from "@/components/DataTable";
import ChartPanel from "@/components/ChartPanel";

export default function Home() {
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
      <main className="min-h-screen bg-slate-50 p-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          직원 관리 대시보드
        </h1>
        <p className="text-slate-500 mb-8">
          Next.js · TypeScript · Tabulator · Recharts
        </p>

        {/* 통계 카드 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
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
                <div
                    className={`w-12 h-12 ${card.color} rounded-xl flex items-center justify-center text-white text-xl font-bold`}
                >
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
        <div className="mb-8">
          <ChartPanel data={employees} />
        </div>

        {/* Tabulator 테이블 */}
        <DataTable data={employees} onDataChange={setEmployees} />
      </main>
  );
}