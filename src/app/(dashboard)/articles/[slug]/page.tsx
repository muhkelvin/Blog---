// src/app/(dashboard)/articles/[slug]/page.tsx
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function ArticleDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: article } = await supabase
    .from('articles')
    .select(`
      *,
      authors ( full_name, avatar_color, bio ),
      categories ( name, color )
    `)
    .eq('slug', slug)
    .single()

  if (!article) {
    notFound()
  }

  const publishDate = article.published_at
    ? new Date(article.published_at).toLocaleDateString('id-ID', { month: 'long', day: 'numeric', year: 'numeric' })
    : 'Draft'

  return (
    <article className="min-h-screen bg-white pb-20">
      {/* Cover Image Area */}
      <div
        className="w-full h-[40vh] min-h-[300px] bg-slate-100 relative"
        style={{
          backgroundImage: article.cover_image_url
            ? `url(${article.cover_image_url})`
            : 'linear-gradient(to bottom right, #f1f5f9, #cbd5e1)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* Main Content Area (overlap dengan cover) */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        <div className="bg-white rounded-t-3xl p-8 sm:p-12 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 border-b-0">

          {/* Back Button & Category */}
          <div className="flex justify-between items-center mb-8">
            <Link href="/articles" className="text-slate-400 hover:text-emerald-600 transition-colors flex items-center text-sm font-medium">
              &larr; Back to Articles
            </Link>
            <span className="bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full">
              {article.categories?.name || 'Uncategorized'}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-slate-900 leading-tight mb-8">
            {article.title}
          </h1>

          {/* Author & Meta */}
          <div className="flex items-center gap-4 pb-8 border-b border-slate-100 mb-10">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-inner"
              style={{ backgroundColor: article.authors?.avatar_color || '#cbd5e1' }}
            >
              {article.authors?.full_name?.charAt(0) || 'U'}
            </div>
            <div>
              <p className="font-medium text-slate-900">{article.authors?.full_name}</p>
              <div className="text-sm text-slate-500 flex items-center gap-2">
                <span>{publishDate}</span>
                <span>&middot;</span>
                <span>{article.read_time || 3} min read</span>
              </div>
            </div>
          </div>

          {/* Body Text */}
          <div className="text-lg text-slate-800 leading-relaxed font-sans">
            {article.content.split('\n').map((paragraph: string, i: number) => (
              <p key={i} className="mb-6">{paragraph}</p>
            ))}
          </div>

        </div>
      </div>
    </article>
  )
}