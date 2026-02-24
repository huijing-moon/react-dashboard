"use client";

import { useEffect, useRef, useState } from "react";
import { TabulatorFull as Tabulator } from "tabulator-tables";
import "tabulator-tables/dist/css/tabulator.min.css";
import * as XLSX from "xlsx";

interface PreviewInfo {
    fileName: string;
    rowCount: number;
    colCount: number;
    sheetName: string;
}

export default function ExcelUploadTable() {
    const tableRef = useRef<HTMLDivElement>(null);
    const tabulatorRef = useRef<Tabulator | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<PreviewInfo | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isSaved, setIsSaved] = useState(false); //저장기능

    useEffect(() => {
        if (!tableRef.current) return;

        tabulatorRef.current = new Tabulator(tableRef.current, {
            data: [],
            layout: "fitColumns",
            height: "",
            placeholder: "📂 엑셀 파일을 업로드하면 여기에 표시돼요",
            columns: [],
        });

        return () => {
            tabulatorRef.current?.destroy();
        };
    }, []);

    // ── 템플릿 다운로드 ─────────────────────────────
    const downloadTemplate = () => {
        const wb = XLSX.utils.book_new();

        // 샘플 데이터 3개
        const templateData = [
            {
                id: 1,
                name: "홍길동",
                department: "개발팀",
                position: "시니어 개발자",
                salary: 6000000,
                startDate: "2020-01-15",
                status: "active",       // active / inactive / vacation
                performance: 90,        // 0 ~ 100
            },
            {
                id: 2,
                name: "김영희",
                department: "디자인팀",
                position: "UX 디자이너",
                salary: 5000000,
                startDate: "2021-03-20",
                status: "vacation",
                performance: 85,
            },
            {
                id: 3,
                name: "이철수",
                department: "마케팅팀",
                position: "마케터",
                salary: 4500000,
                startDate: "2022-07-01",
                status: "inactive",
                performance: 70,
            },
        ];

        const ws = XLSX.utils.json_to_sheet(templateData);

        // 컬럼 너비만 설정
        ws["!cols"] = [
            { wch: 6 },   // id
            { wch: 12 },  // name
            { wch: 14 },  // department
            { wch: 20 },  // position
            { wch: 14 },  // salary
            { wch: 14 },  // startDate
            { wch: 20 },  // status (active / inactive / vacation)
            { wch: 12 },  // performance (0~100)
        ];

        XLSX.utils.book_append_sheet(wb, ws, "직원목록");
        XLSX.writeFile(wb, "직원데이터_업로드양식.xlsx");

    };

    // ── 파일 처리 ───────────────────────────────────
    const processFile = (file: File) => {
        if (!file) return;

        const ext = file.name.split(".").pop()?.toLowerCase();
        if (!["xlsx", "xls", "csv"].includes(ext || "")) {
            alert("xlsx, xls, csv 파일만 업로드 가능해요!");
            return;
        }

        const reader = new FileReader();
        reader.onload = (evt) => {
            const binaryStr = evt.target?.result;
            const workbook = XLSX.read(binaryStr, { type: "binary" });

            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet);

            if (jsonData.length === 0) {
                alert("데이터가 없는 파일이에요!");
                return;
            }

            const columns = Object.keys(jsonData[0]).map((key) => ({
                title: key,
                field: key,
                headerFilter: "input" as const,
                tooltip: true,
            }));

            setPreview({
                fileName: file.name,
                rowCount: jsonData.length,
                colCount: columns.length,
                sheetName,
            });

            tabulatorRef.current?.setColumns(columns);
            tabulatorRef.current?.setData(jsonData);
        };

        reader.readAsBinaryString(file);
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) processFile(file);
        e.target.value = "";
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) processFile(file);
    };

    const handleReset = () => {
        tabulatorRef.current?.setColumns([]);
        tabulatorRef.current?.setData([]);
        setPreview(null);
    };

    const handleSave = () => {
        const data = tabulatorRef.current?.getData();
        if (!data || data.length === 0) {
            alert("저장할 데이터가 없어요!");
            return;
        }

        //  여기에 나중에 API 호출 추가
        // await fetch("/api/employees", { method: "POST", body: JSON.stringify(data) })

        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000); // 3초 후 메시지 사라짐
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">📂 엑셀 업로드</h2>
                    <p className="text-slate-500 text-sm mt-1">
                        xlsx, xls, csv 파일을 업로드하면 자동으로 그리드에 표시돼요
                    </p>
                </div>

                {/* 템플릿 다운로드 버튼 */}
                <button
                    onClick={downloadTemplate}
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition text-sm font-medium shadow"
                >
                    ⬇️ 업로드 양식 다운로드
                </button>
            </div>

            {/* 안내 박스 */}
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl px-5 py-3 text-sm text-indigo-700">
                💡 <strong>업로드 양식을 먼저 다운로드</strong>해서 데이터를 입력한 뒤 업로드하세요.
                헤더명이 양식과 다르면 컬럼이 맞지 않을 수 있어요.
            </div>

            {/* 드래그 앤 드롭 업로드 영역 */}
            <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer ${
                    isDragging
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-slate-300 bg-white hover:border-indigo-400 hover:bg-slate-50"
                }`}
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    className="hidden"
                />
                <p className="text-4xl mb-3">📊</p>
                <p className="text-slate-600 font-medium">
                    클릭하거나 파일을 여기로 드래그하세요
                </p>
                <p className="text-slate-400 text-sm mt-1">xlsx, xls, csv 지원</p>
            </div>

            {/* 미리보기 정보 */}
            {preview && (
                <div className="bg-white rounded-2xl shadow-lg p-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-8">
                            <div>
                                <p className="text-xs text-slate-400">파일명</p>
                                <p className="text-sm font-semibold text-slate-700">
                                    📄 {preview.fileName}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-400">시트명</p>
                                <p className="text-sm font-semibold text-slate-700">
                                    {preview.sheetName}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-400">행 수</p>
                                <p className="text-sm font-bold text-indigo-600">
                                    {preview.rowCount.toLocaleString()}행
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-400">컬럼 수</p>
                                <p className="text-sm font-bold text-indigo-600">
                                    {preview.colCount}개
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleReset}
                            className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition text-sm"
                        >
                            초기화
                        </button>
                    </div>
                </div>
            )}

            {/* 그리드 */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-2">
                    {/* 저장 성공 메시지 */}
                    {isSaved && (
                        <span className="text-emerald-600 text-sm font-medium animate-pulse">
                      ✅ 저장되었습니다!
                    </span>
                    )}
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
                    >
                        💾 저장
                    </button>
                    <button
                        onClick={handleReset}
                        className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition text-sm"
                    >
                        초기화
                    </button>
                </div>
                <h3 className="text-base font-semibold text-slate-700 mb-4">
                    📋 업로드 데이터
                    <span className="text-xs text-slate-400 font-normal ml-2">스크롤</span>

                </h3>

                <div ref={tableRef} />
            </div>
        </div>
    );
}