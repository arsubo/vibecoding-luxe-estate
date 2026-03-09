'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function togglePropertyActive(propertyId: string, currentlyActive: boolean) {
    const supabase = await createClient()
    const { error } = await supabase
        .from('properties')
        .update({ is_active: !currentlyActive })
        .eq('id', propertyId)

    if (error) {
        console.error('[admin] Error toggling property status:', error.message)
        return { success: false, error: error.message }
    }

    revalidatePath('/admin/properties')
    revalidatePath('/')
    return { success: true }
}

export async function createProperty(data: any) {
    const supabase = await createClient()
    const { error } = await supabase
        .from('properties')
        .insert([data])

    if (error) {
        console.error('[admin] Error creating property:', error.message)
        return { success: false, error: error.message }
    }

    revalidatePath('/admin/properties')
    return { success: true }
}

export async function updateProperty(id: string, data: any) {
    const supabase = await createClient()
    const { error } = await supabase
        .from('properties')
        .update(data)
        .eq('id', id)

    if (error) {
        console.error('[admin] Error updating property:', error.message)
        return { success: false, error: error.message }
    }

    revalidatePath('/admin/properties')
    revalidatePath(`/properties/${data.slug}`)
    return { success: true }
}
