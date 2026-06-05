// src/app/actions/article.ts
'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createArticle(formData: FormData) {
    const supabase = await createClient()

    // 1. Ambil data dari form
    const title = formData.get('title') as string
    const excerpt = formData.get('excerpt') as string
    const content = formData.get('content') as string
    const category_id = formData.get('category_id') as string
    const status = formData.get('status') as 'published' | 'draft'

    // 2. Auto-generate slug dari title (contoh: "Halo Dunia" -> "halo-dunia")
    const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '')

    // 3. Auto-calculate Read Time (asumsi 200 kata per menit)
    const wordCount = content.trim().split(/\s+/).length
    const read_time = Math.max(1, Math.ceil(wordCount / 200))

    // 4. Set waktu publikasi jika statusnya published
    const published_at = status === 'published' ? new Date().toISOString() : null

    // (Mock) Gunakan ID Author pertama dari seed data kita sebagai default untuk demo
    const author_id = '11111111-1111-1111-1111-111111111111'

    // 5. Insert ke database Supabase
    const { error } = await supabase.from('articles').insert({
        title,
        slug,
        excerpt,
        content,
        category_id,
        status,
        read_time,
        author_id,
        published_at,
    })

    if (error) {
        console.error('Error inserting article:', error)
        return { success: false, error: error.message }
    }

    // 6. Refresh data di halaman beranda dan daftar artikel
    revalidatePath('/')
    revalidatePath('/articles')

    return { success: true }
}

export async function updateArticle(id: string, formData: FormData) {
    const supabase = await createClient()

    const title = formData.get('title') as string
    const excerpt = formData.get('excerpt') as string
    const content = formData.get('content') as string
    const category_id = formData.get('category_id') as string
    const status = formData.get('status') as 'published' | 'draft'

    const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '')

    const wordCount = content.trim().split(/\s+/).length
    const read_time = Math.max(1, Math.ceil(wordCount / 200))

    const published_at = status === 'published' ? new Date().toISOString() : null

    const { error } = await supabase
        .from('articles')
        .update({
            title,
            slug,
            excerpt,
            content,
            category_id,
            status,
            read_time,
            published_at,
        })
        .eq('id', id)

    if (error) {
        console.error('Error updating article:', error)
        return { success: false, error: error.message }
    }

    revalidatePath('/')
    revalidatePath('/articles')
    revalidatePath(`/articles/${slug}`)

    return { success: true }
}

export async function getArticleById(id: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('id', id)
        .single()

    if (error) return { success: false, error: error.message, data: null }
    return { success: true, data }
}