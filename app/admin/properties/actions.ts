'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function deleteProperty(propertyId: string) {
    const supabase = await createClient()
    const { error } = await supabase
        .from('properties')
        .delete()
        .eq('id', propertyId)

    if (error) {
        console.error('[admin] Error deleting property:', error.message)
        return { success: false, error: error.message }
    }

    revalidatePath('/admin/properties')
    return { success: true }
}
