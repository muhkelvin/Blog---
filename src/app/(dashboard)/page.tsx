// src/app/(dashboard)/page.tsx
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import DashboardHeader from '@/components/layout/DashboardHeader'

// Tambahkan font serif di globals.css atau layout.tsx Anda
// Contoh di layout: className="font-sans text-slate-800 bg-slate-50"

export default async function DashboardHome() {
  const supabase = await createClient()

  // 1. Ambil Data Statistik (Contoh sederhana)
  const { count: totalArticles } = await supabase.from('articles').select('*', { count: 'exact', head: true })
  const { count: totalCategories } = await supabase.from('categories').select('*', { count: 'exact', head: true })
  const { count: totalTags } = await supabase.from('tags').select('*', { count: 'exact', head: true })

  // 2. Ambil Artikel Terbaru beserta relasinya (Author & Category)
  const { data: recentArticles } = await supabase
    .from('articles')
    .select(`
      id, title, slug, excerpt, cover_image_url, read_time, status, published_at,
      authors ( full_name, avatar_color ),
      categories ( name )
    `)
    .order('created_at', { ascending: false })
    .limit(6)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      <DashboardHeader />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {[
          { label: 'Total Articles', value: totalArticles || 0 },
          { label: 'Total Categories', value: totalCategories || 0 },
          { label: 'Total Tags', value: totalTags || 0 },
          { label: 'Published This Month', value: 2 }, // Ini bisa dibuat query dinamis nantinya
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100">
            <h3 className="text-slate-500 text-sm font-medium mb-1">{stat.label}</h3>
            <p className="text-3xl font-serif font-bold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Articles Section */}
      <h2 className="text-2xl font-serif font-bold text-slate-900 mb-6">Recent Articles</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recentArticles?.map((article) => (
          <div key={article.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300">
            {/* Cover Image Placeholder */}
            <div
              className="h-48 w-full bg-slate-100 relative overflow-hidden"
              style={{
                backgroundImage: article.cover_image_url ? `url(${article.cover_image_url})` : 'linear-gradient(to bottom right, #f8fafc, #e2e8f0)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                  {(() => {
                    const category = Array.isArray(article.categories) ? article.categories[0] : (article.categories as any);
                    return category?.name || 'Uncategorized';
                  })()}
                </span>
                {article.status === 'published' ? (
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">Published</span>
                ) : (
                  <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">Draft</span>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-serif font-bold text-slate-900 mb-2 leading-snug group-hover:text-emerald-600 transition-colors">
                <Link href={`/dashboard/articles/${article.slug}`}>
                  {article.title}
                </Link>
              </h3>
              <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                {article.excerpt || 'Tidak ada deskripsi singkat untuk artikel ini.'}
              </p>

              {/* Footer / Meta */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex items-center gap-3">
                  {/* Avatar Bulat dengan inisial */}
                  {(() => {
                    const author = Array.isArray(article.authors) ? article.authors[0] : (article.authors as any);
                    return (
                      <>
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                          style={{ backgroundColor: author?.avatar_color || '#cbd5e1' }}
                        >
                          {author?.full_name ? author.full_name.charAt(0) : 'U'}
                        </div>
                        <span className="text-sm font-medium text-slate-700">
                          {author?.full_name || 'Unknown Author'}
                        </span>
                      </>
                    );
                  })()}
                </div>
                <span className="text-xs text-slate-400 font-medium">
                  {article.read_time} min read
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}