'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

function getNameFromEmail(email: string) {
    const local = email.split('@')[0]
    return local
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
}

export async function getAdminUsers(query?: string) {
    const supabase = await createClient()

    let { data, error } = await supabase.rpc('get_admin_users')

    if (error) {
        console.error('Error fetching admin users:', error)
        return { success: false, data: null, error: error.message }
    }

    if (query && data) {
        const lowerQuery = query.toLowerCase()
        data = data.filter((user: any) => {
            const name = getNameFromEmail(user.email).toLowerCase()
            const email = user.email.toLowerCase()
            return name.includes(lowerQuery) || email.includes(lowerQuery)
        })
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

export async function signOut() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/')
}
