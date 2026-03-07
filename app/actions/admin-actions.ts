'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getAdminUsers() {
    const supabase = await createClient()

    const { data, error } = await supabase.rpc('get_admin_users')

    if (error) {
        console.error('Error fetching admin users:', error)
        return { success: false, data: null, error: error.message }
    }

    return { success: true, data, error: null }
}

export async function updateUserRole(userId: string, targetRole: string) {
    const supabase = await createClient()

    const { error } = await supabase.rpc('set_user_role', {
        target_user_id: userId,
        new_role: targetRole,
    })

    if (error) {
        console.error('Error updating user role:', error)
        return { success: false, error: error.message }
    }

    // Revalidate to show new roles right away
    revalidatePath('/admin/users')

    return { success: true, error: null }
}
