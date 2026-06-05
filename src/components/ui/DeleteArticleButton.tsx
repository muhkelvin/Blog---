'use client'

import { useState } from 'react'
import { deleteArticle } from '@/lib/actions/delete'
import toast from 'react-hot-toast'

export default function DeleteArticleButton({
  articleId,
  articleTitle,
}: {
  articleId: string
  articleTitle: string
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    const result = await deleteArticle(articleId)
    setIsDeleting(false)

    if (result.success) {
      toast.success('Artikel berhasil dihapus!')
      setIsOpen(false)
    } else {
      toast.error(`Gagal menghapus: ${result.error}`)
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="text-sm font-medium text-slate-400 hover:text-red-600 px-3 py-1 rounded-md hover:bg-red-50 transition-colors"
      >
        Delete
      </button>

      {/* Modal Konfirmasi */}
      {isOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
            onClick={() => !isDeleting && setIsOpen(false)}
          />

          {/* Modal Box */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md pointer-events-auto animate-in fade-in zoom-in-95 duration-200">
              {/* Ikon Peringatan */}
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>

              <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">Hapus Artikel?</h3>
              <p className="text-slate-500 mb-6">
                Apakah Anda yakin ingin menghapus artikel{' '}
                <strong className="text-slate-700">"{articleTitle}"</strong>?{' '}
                Tindakan ini tidak dapat dibatalkan.
              </p>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setIsOpen(false)}
                  disabled={isDeleting}
                  className="px-4 py-2 rounded-xl font-medium text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl font-medium transition-colors shadow-sm disabled:opacity-50 flex items-center gap-2"
                >
                  {isDeleting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Menghapus...
                    </>
                  ) : (
                    'Ya, Hapus'
                  )}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}
