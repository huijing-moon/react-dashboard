"use client";

import { useEffect, useRef } from "react";
import { TabulatorFull as Tabulator } from "tabulator-tables";
import "tabulator-tables/dist/css/tabulator.min.css";
import { DateTime } from "luxon";
import * as XLSX from "xlsx"; // ← 이 줄 추가
import { Employee } from "@/types/employee";

interface DataTableProps {
    data: Employee[];
    onDataChange: (data: Employee[]) => void;
}

export default function DataTable({ data, onDataChange }: DataTableProps) {
    const tableRef = useRef<HTMLDivElement>(null);
    const tabulatorRef = useRef<Tabulator | null>(null);

    useEffect(() => {
        if (!tableRef.current) return;
        // 전역 등록
        (window as any).luxon = { DateTime };
        (window as any).XLSX = XLSX; // ← 이 줄 추가

        tabulatorRef.current = new Tabulator(tableRef.current, {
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
                        values: { "": "전체", "개발팀": "개발팀", "디자인팀": "디자인팀", "마케팅팀": "마케팅팀", "인사팀": "인사팀", "영업팀": "영업팀" },
                    },
                },
                { title: "직책", field: "position", editor: "input" },
                {
                    title: "급여",
                    field: "salary",
                    sorter: "number",
                    editor: "number",
                    formatter: "money",
                    formatterParams: { symbol: "₩", thousand: ",", precision: 0 },
                },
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

        return () => {
            tabulatorRef.current?.destroy();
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
        tabulatorRef.current?.addRow(newEmployee, true);
    };

    const exportCSV = () => {
        tabulatorRef.current?.download("csv", "직원데이터.csv", { bom: true });
    };

    const exportExcel = () => {
        tabulatorRef.current?.download("xlsx", "직원데이터.xlsx", {
            sheetName: "직원목록",
        });
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex gap-3 mb-4">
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
    <div ref={tableRef} />
    </div>
);
}