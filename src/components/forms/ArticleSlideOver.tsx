// src/components/forms/ArticleSlideOver.tsx
'use client'

import { useState, useEffect } from 'react'
import { createArticle, updateArticle } from '@/lib/actions/article'
import toast from 'react-hot-toast'

interface ArticleFormData {
  title: string
  excerpt: string
  category_id: string
  status: string
  content: string
}

interface ArticleSlideOverProps {
  isOpen: boolean
  onClose: () => void
  initialData?: any // Data artikel jika dalam mode Edit
}

const DEFAULT_FORM: ArticleFormData = {
  title: '',
  excerpt: '',
  category_id: '33333333-3333-3333-3333-333333333333',
  status: 'draft',
  content: '',
}

export default function ArticleSlideOver({ isOpen, onClose, initialData }: ArticleSlideOverProps) {
  const [isMounted, setIsMounted] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const [formData, setFormData] = useState<ArticleFormData>(DEFAULT_FORM)

  const isEditMode = !!initialData?.id

  useEffect(() => setIsMounted(true), [])

  // Pre-fill form saat mode Edit, atau reset saat panel ditutup
  useEffect(() => {
    if (initialData && isOpen) {
      setFormData({
        title: initialData.title || '',
        excerpt: initialData.excerpt || '',
        category_id: initialData.category_id || DEFAULT_FORM.category_id,
        status: initialData.status || 'draft',
        content: initialData.content || '',
      })
    } else if (!isOpen) {
      setFormData(DEFAULT_FORM)
    }
  }, [initialData, isOpen])

  if (!isMounted) return null

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsPending(true)

    const submitData = new FormData(e.currentTarget)
    const result = isEditMode
      ? await updateArticle(initialData.id, submitData)
      : await createArticle(submitData)

    setIsPending(false)

    if (result.success) {
      toast.success(isEditMode ? 'Artikel berhasil diperbarui!' : 'Artikel berhasil disimpan!')
      onClose()
    } else {
      toast.error(`Gagal menyimpan: ${result.error}`)
    }
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-slate-900/20 backdrop-blur-sm transition-opacity z-50 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={!isPending ? onClose : undefined}
      />

      {/* Slide-over Panel */}
      <div
        className={`fixed inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl transform transition-transform duration-500 ease-in-out z-50 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="px-6 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900">
              {isEditMode ? 'Edit Article' : 'Write Article'}
            </h2>
            {isEditMode && (
              <p className="text-xs text-slate-400 mt-0.5">Editing existing article</p>
            )}
          </div>
          <button
            onClick={onClose}
            disabled={isPending}
            className="text-slate-400 hover:text-slate-600 transition-colors p-2 rounded-full hover:bg-slate-100 disabled:opacity-50"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                type="text"
                placeholder="Enter article title..."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-shadow text-slate-900"
              />
            </div>

            {/* Excerpt */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Excerpt</label>
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                rows={2}
                placeholder="A short summary of the article..."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-shadow text-slate-900 resize-none"
              />
            </div>

            {/* Category & Status */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                <select
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-shadow text-slate-900 bg-white"
                >
                  <option value="33333333-3333-3333-3333-333333333333">Engineering</option>
                  <option value="44444444-4444-4444-4444-444444444444">Design</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-shadow text-slate-900 bg-white"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Content</label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                required
                rows={12}
                placeholder="Write your content here..."
                className="w-full font-mono text-sm border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-shadow text-slate-900"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/50">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="px-6 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-sm disabled:opacity-50 flex items-center gap-2"
            >
              {isPending ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Saving...
                </>
              ) : isEditMode ? 'Update Article' : 'Save Article'}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}