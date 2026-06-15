// src/app/(dashboard)/categories/CategoriesClient.tsx
'use client'

import { useState } from 'react'
import CategorySlideOver from '@/components/forms/CategorySlideOver'

interface Category {
  id: string
  name: string
  slug: string
  description: string
  color: string
  articles: { count: number }[]
}

interface CategoriesClientProps {
  initialCategories: Category[]
}

export default function CategoriesClient({ initialCategories }: CategoriesClientProps) {
  const [isSlideOverOpen, setIsSlideOverOpen] = useState(false)
  const [categories, setCategories] = useState(initialCategories)

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-serif font-bold text-slate-900 tracking-tight">Categories</h1>
            <p className="text-slate-500 mt-2 text-lg">Kelola topik utama untuk publikasi Anda.</p>
          </div>
          <button
            onClick={() => setIsSlideOverOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
          >
            + Add Category
          </button>
        </div>

        {/* Grid Kategori */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const articleCount = category.articles?.[0]?.count ?? 0

            return (
              <div
                key={category.id}
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group"
              >
                {/* Aksen warna di bagian atas kartu */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: category.color || '#10B981' }}
                />

                <div className="mt-2 flex justify-between items-start">
                  <div className="flex-1 min-w-0 pr-4">
                    <h3 className="text-xl font-serif font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                      {category.name}
                    </h3>
                    <span className="inline-block bg-slate-50 text-slate-500 text-xs font-mono px-2 py-1 rounded mb-4 border border-slate-200">
                      /{category.slug}
                    </span>
                  </div>

                  {/* Badge jumlah artikel */}
                  <div className="flex flex-col items-center justify-center bg-slate-50 rounded-xl w-14 h-14 border border-slate-100 shrink-0">
                    <span className="text-lg font-bold text-slate-900 leading-none">{articleCount}</span>
                    <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide mt-0.5">Posts</span>
                  </div>
                </div>

                <p className="text-slate-500 text-sm mb-6 line-clamp-2 min-h-[40px]">
                  {category.description || 'Tidak ada deskripsi untuk kategori ini.'}
                </p>

                <div className="flex gap-3">
                  <button className="flex-1 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                    Edit
                  </button>
                  <button className="bg-white border border-slate-200 text-red-500 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-50 hover:border-red-200 transition-colors">
                    Delete
                  </button>
                </div>
              </div>
            )
          })}

          {/* Empty State */}
          {(!categories || categories.length === 0) && (
            <div className="col-span-full text-center py-20 bg-white rounded-2xl border border-slate-100">
              <p className="text-slate-400 text-lg">No categories found.</p>
              <p className="text-slate-300 text-sm mt-1">Click "+ Add Category" to create one.</p>
            </div>
          )}
        </div>

      </div>

      <CategorySlideOver
        isOpen={isSlideOverOpen}
        onClose={() => setIsSlideOverOpen(false)}
      />
    </>
  )
}
