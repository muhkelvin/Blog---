// src/lib/actions/category.ts
'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createCategory(formData: FormData) {
    const supabase = await createClient()

    const name = formData.get('name') as string
    const description = formData.get('description') as string
    const color = formData.get('color') as string

    // Auto-generate slug dari name
    const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '')

    const { error } = await supabase.from('categories').insert({
        name,
        slug,
        description,
        color: color || '#10B981',
    })

    if (error) {
        console.error('Error inserting category:', error)
        return { success: false, error: error.message }
    }

    revalidatePath('/dashboard/categories')
    revalidatePath('/')

    return { success: true }
}
