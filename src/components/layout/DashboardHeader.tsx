// src/components/layout/DashboardHeader.tsx
'use client'

import { useState } from 'react'
import ArticleSlideOver from '@/components/forms/ArticleSlideOver'

export default function DashboardHeader() {
    const [isSlideOverOpen, setIsSlideOverOpen] = useState(false)

    return (
        <>
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-slate-900 tracking-tight">Dashboard</h1>
                    <p className="text-slate-500 mt-2 text-lg">Kelola konten dan publikasi Anda.</p>
                </div>
                <button
                    onClick={() => setIsSlideOverOpen(true)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                >
                    + Write Article
                </button>
            </div>

            <ArticleSlideOver
                isOpen={isSlideOverOpen}
                onClose={() => setIsSlideOverOpen(false)}
            />
        </>
    )
}