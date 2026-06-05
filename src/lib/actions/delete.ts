'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function deleteArticle(id: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('articles')
    .delete()
    .eq('id', id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath('/articles')
  revalidatePath('/')

  return { success: true }
}
