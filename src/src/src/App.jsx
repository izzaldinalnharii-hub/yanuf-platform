import React, { useState } from 'react';

export default function App() {
  const [role, setRole] = useState('landing');

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-6 border border-slate-200 space-y-4">
        <h1 className="text-2xl font-extrabold text-[#213D4B]">منصة ينوف | YANUF</h1>
        <p className="text-sm text-slate-600">
          تم تشغيل البنية بنجاح! استبدل هذا الملف بكود <strong>تطبيق منصة ينوف الكامل</strong> من المحرر لعرض كامل الواجهات.
        </p>
        <div className="flex gap-2">
          <button onClick={() => setRole('landing')} className="px-4 py-2 rounded-xl bg-[#213D4B] text-white text-sm font-bold">الزوار</button>
          <button onClick={() => setRole('marketer')} className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-bold">المسوق</button>
          <button onClick={() => setRole('admin')} className="px-4 py-2 rounded-xl bg-slate-800 text-white text-sm font-bold">الإدارة</button>
        </div>
        <div className="p-4 rounded-xl bg-slate-100 text-sm font-semibold">الواجهة الحالية: {role}</div>
      </div>
    </div>
  );
}
