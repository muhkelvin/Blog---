// src/app/(dashboard)/articles/page.tsx
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Suspense } from 'react'
import ArticleFilters from '@/components/ui/ArticleFilters'
import DashboardHeader from '@/components/layout/DashboardHeader'
import DeleteArticleButton from '@/components/ui/DeleteArticleButton'
import EditArticleButton from '@/components/ui/EditArticleButton'

interface ArticlesPageProps {
  searchParams: Promise<{ q?: string; status?: string; category?: string }>
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const { q, status, category } = await searchParams
  const supabase = await createClient()

  // Ambil kategori untuk filter dropdown
  const { data: categories } = await supabase
    .from('categories')
    .select('id, name')
    .order('name')

  // Build query artikel dengan filter dinamis
  let query = supabase
    .from('articles')
    .select(`
      id, title, slug, excerpt, cover_image_url, status, read_time, published_at, created_at,
      authors ( full_name, avatar_color ),
      categories ( name, color )
    `)
    .order('created_at', { ascending: false })

  if (q) query = query.ilike('title', `%${q}%`)
  if (status) query = query.eq('status', status)
  if (category) query = query.eq('category_id', category)

  const { data: articles } = await query

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <DashboardHeader />

      {/* Filter Section */}
      <Suspense>
        <ArticleFilters categories={categories || []} />
      </Suspense>

      {/* Articles Count */}
      <p className="text-sm text-slate-400 mb-6">
        {articles?.length || 0} article{articles?.length !== 1 ? 's' : ''} found
      </p>

      {/* Articles Grid */}
      {!articles || articles.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <p className="text-slate-400 text-lg">No articles found.</p>
          <p className="text-slate-300 text-sm mt-1">Try adjusting your filters or write a new article.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div
              key={article.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300"
            >
              {/* Cover Image */}
              <div
                className="h-44 w-full bg-slate-100 relative overflow-hidden"
                style={{
                  backgroundImage: article.cover_image_url
                    ? `url(${article.cover_image_url})`
                    : 'linear-gradient(135deg, #f0fdf4 0%, #d1fae5 100%)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="absolute top-3 left-3 flex gap-2">
                  {(() => {
                    const category = Array.isArray(article.categories) ? article.categories[0] : (article.categories as any);
                    return category?.name ? (
                      <span className="bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                        {category.name}
                      </span>
                    ) : null;
                  })()}
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full shadow-sm ${
                      article.status === 'published'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {article.status === 'published' ? 'Published' : 'Draft'}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h2 className="text-lg font-serif font-bold text-slate-900 mb-2 leading-snug group-hover:text-emerald-600 transition-colors">
                  <Link href={`/dashboard/articles/${article.slug}`}>{article.title}</Link>
                </h2>
                <p className="text-slate-500 text-sm mb-5 line-clamp-2 leading-relaxed">
                  {article.excerpt || 'Tidak ada deskripsi singkat.'}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-2">
                    {(() => {
                      const author = Array.isArray(article.authors) ? article.authors[0] : (article.authors as any);
                      return (
                        <>
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                            style={{ backgroundColor: author?.avatar_color || '#cbd5e1' }}
                          >
                            {author?.full_name?.charAt(0) ?? 'U'}
                          </div>
                          <span className="text-sm font-medium text-slate-700 truncate">
                            {author?.full_name ?? 'Unknown'}
                          </span>
                        </>
                      );
                    })()}
                  </div>
                  {/* Action Buttons (muncul saat hover kartu) */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <EditArticleButton articleId={article.id} />
                    <DeleteArticleButton articleId={article.id} articleTitle={article.title} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
