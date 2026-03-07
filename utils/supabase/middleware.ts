import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
                    supabaseResponse = NextResponse.next({
                        request,
                    })
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    )
                },
            },
        }
    )

    // Refresh session token
    const {
        data: { user },
    } = await supabase.auth.getUser()

    // Failsafe: ensure user always has a row in user_roles on first login.
    // This handles cases where the DB trigger didn't fire (e.g. OAuth re-logins
    // or users that existed before the trigger was created).
    if (user) {
        const { error: upsertError } = await supabase
            .from('user_roles')
            .upsert(
                { id: user.id, role: 'user', email: user.email },
                { onConflict: 'id', ignoreDuplicates: true }
            )
        if (upsertError) {
            console.error('[middleware] Failed to upsert user_roles:', upsertError.message)
        }
    }

    const isAdminRoute = request.nextUrl.pathname.startsWith('/admin')

    // Rule 1: Not authenticated on an admin route
    if (!user && isAdminRoute) {
        const url = request.nextUrl.clone()
        url.pathname = '/'
        return NextResponse.redirect(url)
    }

    // Rule 2: Authenticated on an admin route. We need to check if the user is an admin.
    if (user && isAdminRoute) {
        // Use a SECURITY DEFINER RPC so the role check always works,
        // bypassing RLS which can silently block direct table queries from middleware.
        const { data: role, error: roleError } = await supabase.rpc('get_my_role')

        if (roleError) {
            console.error('[middleware] get_my_role error:', roleError.message)
        }

        if (!role || role !== 'admin') {
            const url = request.nextUrl.clone()
            url.pathname = '/'
            return NextResponse.redirect(url)
        }
    }

    return supabaseResponse
}
