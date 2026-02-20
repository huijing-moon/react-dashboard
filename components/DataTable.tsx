"use client";

import { useEffect, useRef } from "react";
import { TabulatorFull as Tabulator } from "tabulator-tables";
import "tabulator-tables/dist/css/tabulator.min.css";
import { DateTime } from "luxon";
import * as XLSX from "xlsx";
import { Employee } from "@/types/employee";

interface DataTableProps {
    data: Employee[];
    onDataChange: (data: Employee[]) => void;
}

export default function DataTable({ data, onDataChange }: DataTableProps) {
    // 그리드 1 - 페이징 (기본 정보)
    const table1Ref = useRef<HTMLDivElement>(null);
    const tabulator1Ref = useRef<Tabulator | null>(null);

    // 그리드 2 - 스크롤 (급여/성과 상세)
    const table2Ref = useRef<HTMLDivElement>(null);
    const tabulator2Ref = useRef<Tabulator | null>(null);

    useEffect(() => {
        if (!table1Ref.current || !table2Ref.current) return;

        (window as any).luxon = { DateTime };
        (window as any).XLSX = XLSX;

        // ── 그리드 1: 페이징 방식 ──────────────────────────
        tabulator1Ref.current = new Tabulator(table1Ref.current, {
            data,
            layout: "fitColumns",
            pagination: true,
            paginationSize: 5,
            paginationSizeSelector: [5, 10, 20],
            movableColumns: true,
            history: true,
            columns: [
                { title: "ID", field: "id", width: 60, sorter: "number" },
                {
                    title: "이름",
                    field: "name",
                    editor: "input",
                    headerFilter: "input",
                    headerFilterPlaceholder: "이름 검색...",
                },
                {
                    title: "부서",
                    field: "department",
                    editor: "list",
                    editorParams: {
                        values: ["개발팀", "디자인팀", "마케팅팀", "인사팀", "영업팀"],
                    },
                    headerFilter: "list",
                    headerFilterParams: {
                        values: {
                            "": "전체",
                            개발팀: "개발팀",
                            디자인팀: "디자인팀",
                            마케팅팀: "마케팅팀",
                            인사팀: "인사팀",
                            영업팀: "영업팀",
                        },
                    },
                },
                { title: "직책", field: "position", editor: "input" },
                { title: "입사일", field: "startDate", sorter: "date", editor: "date" },
                {
                    title: "상태",
                    field: "status",
                    editor: "list",
                    editorParams: {
                        values: { active: "재직", inactive: "퇴직", vacation: "휴가" },
                    },
                    formatter: (cell) => {
                        const val = cell.getValue();
                        const map: Record<string, string> = {
                            active: '<span style="color:#22c55e;font-weight:bold">● 재직</span>',
                            inactive: '<span style="color:#ef4444;font-weight:bold">● 퇴직</span>',
                            vacation: '<span style="color:#f59e0b;font-weight:bold">● 휴가</span>',
                        };
                        return map[val] || val;
                    },
                },
                {
                    title: "삭제",
                    formatter: () =>
                        '<button style="background:#ef4444;color:white;border:none;padding:4px 10px;border-radius:4px;cursor:pointer">삭제</button>',
                    width: 80,
                    hozAlign: "center",
                    cellClick: (_e, cell) => {
                        if (confirm("정말 삭제하시겠습니까?")) {
                            cell.getRow().delete();
                        }
                    },
                },
            ],
            dataChanged: (newData: Employee[]) => {
                onDataChange(newData);
            },
        });

        // ── 그리드 2: 스크롤 방식 ──────────────────────────
        tabulator2Ref.current = new Tabulator(table2Ref.current, {
            data,
            layout: "fitColumns",
            height: "", // ← 고정 높이 → 스크롤 활성화, 고정해제해놓음
            movableColumns: true,
            columns: [
                { title: "ID", field: "id", width: 60, sorter: "number" },
                {
                    title: "이름",
                    field: "name",
                    headerFilter: "input",
                    headerFilterPlaceholder: "이름 검색...",
                },
                { title: "부서", field: "department" },
                {
                    title: "급여",
                    field: "salary",
                    sorter: "number",
                    editor: "number",
                    formatter: "money",
                    formatterParams: { symbol: "₩", thousand: ",", precision: 0 },
                },
                {
                    title: "성과(%)",
                    field: "performance",
                    sorter: "number",
                    editor: "number",
                    formatter: "progress",
                    formatterParams: {
                        min: 0,
                        max: 100,
                        color: ["#ef4444", "#f59e0b", "#22c55e"],
                    },
                },
                {
                    title: "급여 등급",
                    field: "salary",
                    formatter: (cell) => {
                        const salary = cell.getValue();
                        if (salary >= 6000000) return '<span style="color:#6366f1;font-weight:bold">🥇 S등급</span>';
                        if (salary >= 5000000) return '<span style="color:#22c55e;font-weight:bold">🥈 A등급</span>';
                        if (salary >= 4000000) return '<span style="color:#f59e0b;font-weight:bold">🥉 B등급</span>';
                        return '<span style="color:#94a3b8;">C등급</span>';
                    },
                },
            ],
            dataChanged: (newData: Employee[]) => {
                onDataChange(newData);
            },
        });

        return () => {
            tabulator1Ref.current?.destroy();
            tabulator2Ref.current?.destroy();
        };
    }, []);

    const addRow = () => {
        const newEmployee: Employee = {
            id: Date.now(),
            name: "신규 직원",
            department: "개발팀",
            position: "주니어",
            salary: 3500000,
            startDate: new Date().toISOString().split("T")[0],
            status: "active",
            performance: 70,
        };
        tabulator1Ref.current?.addRow(newEmployee, true);
        tabulator2Ref.current?.addRow(newEmployee, true);
    };

    const exportCSV = () => {
        tabulator1Ref.current?.download("csv", "직원데이터.csv", { bom: true });
    };

    const exportExcel = () => {
        tabulator1Ref.current?.download("xlsx", "직원데이터.xlsx", {
            sheetName: "직원목록",
        });
    };

    return (
        <div className="space-y-6">
            {/* 툴바 */}
            <div className="flex gap-3">
                <button
                    onClick={addRow}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
                >
                    + 직원 추가
                </button>
                <button
                    onClick={exportCSV}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition text-sm font-medium"
                >
                    CSV 내보내기
                </button>
                <button
                    onClick={exportExcel}
                    className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition text-sm font-medium"
                >
                    Excel 내보내기
                </button>
            </div>

            {/* 그리드 1 - 페이징 */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-base font-semibold text-slate-700 mb-4">
                    📋 기본 정보 <span className="text-xs text-slate-400 font-normal ml-2">페이지네이션</span>
                </h3>
                <div ref={table1Ref} />
            </div>

            {/* 그리드 2 - 스크롤 */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-base font-semibold text-slate-700 mb-4">
                    💰 급여 &amp; 성과 상세 <span className="text-xs text-slate-400 font-normal ml-2">스크롤</span>
                </h3>
                <div ref={table2Ref} />
            </div>
        </div>
    );
}