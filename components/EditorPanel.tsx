"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import { Color } from "@tiptap/extension-color";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { useState } from "react";

export default function EditorPanel() {
    const [isSaved, setIsSaved] = useState(false);
    const [previewContent, setPreviewContent] = useState("");

    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit,
            Underline,
            TextStyle,
            Color,
            TextAlign.configure({ types: ["heading", "paragraph"] }),
            Image,
            Link.configure({ openOnClick: false }),
        ],
        content: `
      <h2>✏️ 제목을 입력하세요</h2>
      <p>여기에 내용을 작성하세요. <strong>굵게</strong>, <em>기울임</em>, <u>밑줄</u> 등 다양한 서식을 사용할 수 있어요.</p>
      <ul>
        <li>목록 항목 1</li>
        <li>목록 항목 2</li>
      </ul>
    `,
        onUpdate: ({ editor }) => {
            setPreviewContent(editor.getHTML()); // ← 타이핑할 때마다 state 업데이트
        },
        onCreate: ({ editor }) => {
            setPreviewContent(editor.getHTML()); // ← 초기값 세팅
        },
        editorProps: {
            attributes: {
                class: "focus:outline-none min-h-[600px] p-6 text-slate-700",
            },
        },
    });

    const handleSave = () => {
        if (!editor) return;
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000);
    };

    const handleClear = () => {
        if (confirm("내용을 모두 지우시겠습니까?")) {
            editor?.commands.clearContent();
        }
    };

    const insertImage = () => {
        const url = prompt("이미지 URL을 입력하세요:");
        if (url) editor?.chain().focus().setImage({ src: url }).run();
    };

    const setLink = () => {
        const url = prompt("링크 URL을 입력하세요:");
        if (url) editor?.chain().focus().setLink({ href: url }).run();
    };

    if (!editor) return null;

    const btnClass = (active: boolean) =>
        `px-2.5 py-1.5 rounded text-sm font-medium transition-all ${
            active
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
        }`;

    return (
        <div className="space-y-6">
            {/* 상단 타이틀 */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">✏️ 에디터</h2>
                    <p className="text-slate-500 text-sm mt-1">
                        왼쪽에서 작성하면 오른쪽에 실시간으로 미리보기가 나타나요
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    {isSaved && (
                        <span className="text-emerald-600 text-sm font-medium animate-pulse">
              ✅ 저장되었습니다!
            </span>
                    )}
                    <button onClick={handleSave}
                            className="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition text-sm font-medium shadow">
                        💾 저장
                    </button>
                    <button onClick={handleClear}
                            className="px-5 py-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition text-sm font-medium">
                        🗑️ 초기화
                    </button>
                </div>
            </div>

            {/* ── 상단 툴바 (기존과 동일) ── */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="border-b border-slate-200 px-4 py-3 flex flex-wrap gap-1.5 bg-slate-50">

                    {/* 텍스트 서식 */}
                    <div className="flex gap-1 border-r border-slate-200 pr-2 mr-1">
                        <button onClick={() => editor.chain().focus().toggleBold().run()}
                                className={btnClass(editor.isActive("bold"))}><strong>B</strong></button>
                        <button onClick={() => editor.chain().focus().toggleItalic().run()}
                                className={btnClass(editor.isActive("italic"))}><em>I</em></button>
                        <button onClick={() => editor.chain().focus().toggleUnderline().run()}
                                className={btnClass(editor.isActive("underline"))}><u>U</u></button>
                        <button onClick={() => editor.chain().focus().toggleStrike().run()}
                                className={btnClass(editor.isActive("strike"))}><s>S</s></button>
                    </div>

                    {/* 헤딩 */}
                    <div className="flex gap-1 border-r border-slate-200 pr-2 mr-1">
                        <button onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                                className={btnClass(editor.isActive("heading", { level: 1 }))}>H1</button>
                        <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                                className={btnClass(editor.isActive("heading", { level: 2 }))}>H2</button>
                        <button onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                                className={btnClass(editor.isActive("heading", { level: 3 }))}>H3</button>
                    </div>

                    {/* 정렬 */}
                    <div className="flex gap-1 border-r border-slate-200 pr-2 mr-1">
                        <button onClick={() => editor.chain().focus().setTextAlign("left").run()}
                                className={btnClass(editor.isActive({ textAlign: "left" }))}>◀</button>
                        <button onClick={() => editor.chain().focus().setTextAlign("center").run()}
                                className={btnClass(editor.isActive({ textAlign: "center" }))}>▶◀</button>
                        <button onClick={() => editor.chain().focus().setTextAlign("right").run()}
                                className={btnClass(editor.isActive({ textAlign: "right" }))}>▶</button>
                    </div>

                    {/* 목록 */}
                    <div className="flex gap-1 border-r border-slate-200 pr-2 mr-1">
                        <button onClick={() => editor.chain().focus().toggleBulletList().run()}
                                className={btnClass(editor.isActive("bulletList"))}>• 목록</button>
                        <button onClick={() => editor.chain().focus().toggleOrderedList().run()}
                                className={btnClass(editor.isActive("orderedList"))}>1. 목록</button>
                    </div>

                    {/* 기타 */}
                    <div className="flex gap-1 border-r border-slate-200 pr-2 mr-1">
                        <button onClick={() => editor.chain().focus().toggleBlockquote().run()}
                                className={btnClass(editor.isActive("blockquote"))}>❝</button>
                        <button onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                                className={btnClass(editor.isActive("codeBlock"))}>{"<>"}</button>
                    </div>

                    {/* 이미지 / 링크 */}
                    <div className="flex gap-1 border-r border-slate-200 pr-2 mr-1">
                        <button onClick={insertImage} className={btnClass(false)}>🖼️</button>
                        <button onClick={setLink} className={btnClass(editor.isActive("link"))}>🔗</button>
                    </div>

                    {/* 색상 */}
                    <div className="flex gap-1 border-r border-slate-200 pr-2 mr-1">
                        {["#ef4444", "#f59e0b", "#22c55e", "#6366f1", "#000000"].map((color) => (
                            <button key={color}
                                    onClick={() => editor.chain().focus().setColor(color).run()}
                                    className="w-7 h-7 rounded border border-slate-200 hover:scale-110 transition-transform"
                                    style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>

                    {/* 실행취소 / 재실행 */}
                    <div className="flex gap-1">
                        <button onClick={() => editor.chain().focus().undo().run()}
                                className={btnClass(false)}>↩️</button>
                        <button onClick={() => editor.chain().focus().redo().run()}
                                className={btnClass(false)}>↪️</button>
                    </div>
                </div>

                {/* ── 좌우 분할 ── */}
                <div className="flex divide-x divide-slate-200">

                    {/* 왼쪽 — 에디터 작성 영역 */}
                    <div className="flex-1">
                        <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                            <span className="text-xs font-medium text-slate-500">편집</span>
                        </div>
                        <div className="overflow-y-auto" style={{ maxHeight: "600px" }}>
                            <EditorContent editor={editor} />
                        </div>
                    </div>

                    {/* 오른쪽 — 실시간 미리보기 */}
                    <div className="flex-1">
                        <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                            <span className="text-xs font-medium text-slate-500">미리보기</span>
                        </div>
                        <div
                            className="p-6 text-slate-700 overflow-y-auto prose max-w-none"
                            style={{ maxHeight: "600px" }}
                            dangerouslySetInnerHTML={{ __html: previewContent  }}
                        />
                    </div>

                </div>
            </div>
        </div>
    );
}
