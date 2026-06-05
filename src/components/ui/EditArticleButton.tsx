'use client'

import { useState } from 'react'
import { getArticleById } from '@/lib/actions/article'
import ArticleSlideOver from '@/components/forms/ArticleSlideOver'
import toast from 'react-hot-toast'

export default function EditArticleButton({ articleId }: { articleId: string }) {
  const [isFetching, setIsFetching] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [articleData, setArticleData] = useState<any>(null)

  const handleEditClick = async () => {
    setIsFetching(true)
    const result = await getArticleById(articleId)
    setIsFetching(false)

    if (result.success && result.data) {
      setArticleData(result.data)
      setIsOpen(true)
    } else {
      toast.error('Gagal mengambil data artikel.')
    }
  }

  return (
    <>
      <button
        onClick={handleEditClick}
        disabled={isFetching}
        className="text-sm font-medium text-slate-400 hover:text-blue-600 px-3 py-1 rounded-md hover:bg-blue-50 transition-colors disabled:opacity-50 flex items-center gap-1"
      >
        {isFetching ? (
          <>
            <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Loading...
          </>
        ) : (
          'Edit'
        )}
      </button>

      <ArticleSlideOver
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        initialData={articleData}
      />
    </>
  )
}
