"use client";

interface SidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const menus = [
    { id: "dashboard", icon: "📊", label: "대시보드" },
    { id: "employees", icon: "👥", label: "직원 관리" },
    { id: "analytics", icon: "📈", label: "분석" },
    { id: "upload", icon: "📂", label: "엑셀 업로드" },
    { id: "editor", icon: "✏️", label: "에디터" },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
    return (
        <aside className="fixed left-0 top-0 h-full w-56 bg-slate-900 text-white flex flex-col z-10">
            {/* 로고 */}
            <div className="px-6 py-6 border-b border-slate-700">
                <h1 className="text-lg font-bold text-white">🏢 HR Dashboard</h1>
                <p className="text-slate-400 text-xs mt-1">직원 관리 시스템</p>
            </div>

            {/* 메뉴 */}
            <nav className="flex-1 px-3 py-4 space-y-1">
                {menus.map((menu) => (
                    <button
                        key={menu.id}
                        onClick={() => onTabChange(menu.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                            activeTab === menu.id
                                ? "bg-indigo-600 text-white shadow-lg"
                                : "text-slate-400 hover:bg-slate-800 hover:text-white"
                        }`}
                    >
                        <span className="text-lg">{menu.icon}</span>
                        {menu.label}
                    </button>
                ))}
            </nav>

            {/* 하단 */}
            <div className="px-6 py-4 border-t border-slate-700">
                <p className="text-slate-500 text-xs">Next.js · Tabulator · Recharts</p>
            </div>
        </aside>
    );
}