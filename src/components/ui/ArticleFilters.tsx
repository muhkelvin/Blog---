// src/components/ui/ArticleFilters.tsx
'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

interface ArticleFiltersProps {
  categories: { id: string; name: string }[]
}

export default function ArticleFilters({ categories }: ArticleFiltersProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString())
      Object.entries(updates).forEach(([key, value]) => {
        if (value) params.set(key, value)
        else params.delete(key)
      })
      return params.toString()
    },
    [searchParams]
  )

  const currentStatus = searchParams.get('status') || ''
  const currentCategory = searchParams.get('category') || ''
  const currentSearch = searchParams.get('q') || ''

  const statusOptions = [
    { label: 'All', value: '' },
    { label: 'Published', value: 'published' },
    { label: 'Draft', value: 'draft' },
  ]

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-8">
      {/* Search Input */}
      <div className="relative flex-1">
        <svg
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          defaultValue={currentSearch}
          placeholder="Search articles..."
          onChange={(e) => {
            const qs = createQueryString({ q: e.target.value })
            router.push(`${pathname}?${qs}`)
          }}
          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-shadow text-slate-900 bg-white"
        />
      </div>

      {/* Status Filter */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
        {statusOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => {
              const qs = createQueryString({ status: opt.value })
              router.push(`${pathname}?${qs}`)
            }}
            className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all ${
              currentStatus === opt.value
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Category Filter */}
      <select
        value={currentCategory}
        onChange={(e) => {
          const qs = createQueryString({ category: e.target.value })
          router.push(`${pathname}?${qs}`)
        }}
        className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-shadow text-slate-900 bg-white"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
    </div>
  )
}
