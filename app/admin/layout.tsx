import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { AdminNavLinks } from './AdminNavLinks'
import { signOut } from '@/app/actions/admin-actions'
import { cookies } from 'next/headers'
import { getDictionary } from '@/lib/dictionaries'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) redirect('/')

    const { data: role } = await supabase.rpc('get_my_role')
    if (role !== 'admin') redirect('/')

    const cookieStore = await cookies()
    const locale = cookieStore.get('LOCALE')?.value || 'en'
    const dict = await getDictionary(locale)
    const adminDict = dict.admin

    const avatarUrl = user.user_metadata?.avatar_url
        || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.email || 'Admin')}&background=006655&color=fff&bold=true`



    return (
        <div className="min-h-screen bg-background-light flex flex-col">

            {/* ── Top Navbar ── */}
            <nav className="sticky top-0 z-50 bg-white border-b border-nordic-dark/5 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">

                        {/* Logo + Nav Links */}
                        <div className="flex items-center gap-10">
                            <Link href="/admin" className="flex items-center gap-2 flex-shrink-0">
                                <div className="w-8 h-8 rounded-lg bg-mosque flex items-center justify-center">
                                    <span className="material-icons text-white text-lg">apartment</span>
                                </div>
                                <span className="font-bold text-lg text-nordic-dark tracking-tight hidden sm:block">
                                    LuxeEstate
                                </span>
                            </Link>

                            <AdminNavLinks dict={adminDict.nav} />
                        </div>

                        {/* Right: user info + avatar + back link */}
                        <div className="flex items-center gap-4">
                            <Link
                                href="/"
                                className="hidden sm:flex items-center gap-1 text-xs text-nordic-dark/40 hover:text-mosque transition-colors"
                            >
                                <span className="material-icons text-sm">arrow_back</span>
                                {adminDict.nav.backToStore}
                            </Link>

                            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                                <div className="hidden sm:flex flex-col items-end">
                                    <span className="text-sm font-semibold text-nordic-dark leading-tight truncate max-w-[180px]">
                                        {user.email}
                                    </span>
                                    <span className="text-xs text-mosque font-medium capitalize">{role}</span>
                                </div>
                                <div className="h-9 w-9 rounded-full overflow-hidden ring-2 ring-mosque/20 flex-shrink-0">
                                    <img
                                        src={avatarUrl}
                                        alt="Admin"
                                        className="h-full w-full object-cover"
                                        referrerPolicy="no-referrer"
                                    />
                                </div>
                                <form action={signOut} className="ml-1">
                                    <button
                                        type="submit"
                                        className="flex items-center justify-center h-9 w-9 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition-all duration-200"
                                        title={dict.nav.signOut}
                                    >
                                        <span className="material-icons text-[20px]">logout</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* ── Page Content ── */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div>
    )
}
