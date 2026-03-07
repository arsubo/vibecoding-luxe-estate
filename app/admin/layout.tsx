import Link from 'next/link'
import { ReactNode } from 'react'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export default async function AdminLayout({ children }: { children: ReactNode }) {
    const supabase = await createClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/')
    }

    // Use SECURITY DEFINER RPC to bypass RLS — direct SELECT can silently
    // return null if the auth JWT context doesn't propagate correctly.
    const { data: role } = await supabase.rpc('get_my_role')

    if (role !== 'admin') {
        redirect('/')
    }

    return (
        <div className="flex min-h-screen bg-gray-50 flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-white border-r border-gray-200 shadow-sm flex flex-col p-4">
                <h2 className="text-xl text-mosque font-bold mb-6 font-serif">Luxe Administrator</h2>
                <nav className="flex flex-col gap-2">
                    <Link
                        href="/admin"
                        className="px-4 py-2 text-gray-700 rounded hover:bg-mosque hover:text-white transition-colors"
                    >
                        Dashboard
                    </Link>
                    <Link
                        href="/admin/properties"
                        className="px-4 py-2 text-gray-700 rounded hover:bg-mosque hover:text-white transition-colors"
                    >
                        Properties
                    </Link>
                    <Link
                        href="/admin/users"
                        className="px-4 py-2 text-gray-700 rounded hover:bg-mosque hover:text-white transition-colors"
                    >
                        Manage Users
                    </Link>
                    <hr className="my-4 border-gray-200" />
                    <Link
                        href="/"
                        className="px-4 py-2 text-gray-500 rounded hover:bg-gray-100 transition-colors"
                    >
                        Return to Storefront
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 md:p-8 overflow-y-auto w-full">
                {children}
            </main>
        </div>
    )
}
