// src/app/(dashboard)/categories/page.tsx
import { createClient } from '@/lib/supabase/server'
import CategoriesClient from './CategoriesClient'

export default async function CategoriesPage() {
  const supabase = await createClient()

  // Ambil daftar kategori beserta jumlah artikel di masing-masing
  const { data: categories } = await supabase
    .from('categories')
    .select(`
      id,
      name,
      slug,
      description,
      color,
      articles ( count )
    `)
    .order('name')

  return <CategoriesClient initialCategories={categories || []} />
}
