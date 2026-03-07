import Link from 'next/link'
import { cookies } from 'next/headers'
import { getDictionary } from '@/lib/dictionaries'

export default async function AdminPage() {
    const cookieStore = await cookies()
    const locale = cookieStore.get('LOCALE')?.value || 'en'
    const dict = await getDictionary(locale)
    const adminDict = dict.admin.dashboard

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-nordic-dark tracking-tight">{adminDict.title}</h1>
                <p className="text-nordic-muted mt-1 text-sm">{adminDict.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
                <Link
                    href="/admin/properties"
                    className="group bg-white rounded-xl border border-gray-200 shadow-sm p-8 flex flex-col items-center gap-4 hover:border-mosque hover:shadow-md transition-all hover:-translate-y-1"
                >
                    <div className="w-14 h-14 rounded-full bg-mosque/10 flex items-center justify-center text-mosque group-hover:bg-mosque group-hover:text-white transition-all">
                        <span className="material-icons text-3xl">apartment</span>
                    </div>
                    <div className="text-center">
                        <h2 className="text-lg font-bold text-nordic-dark group-hover:text-mosque transition-colors">{adminDict.manageProperties}</h2>
                        <p className="text-sm text-nordic-muted mt-1">{adminDict.managePropertiesDesc}</p>
                    </div>
                </Link>

                <Link
                    href="/admin/users"
                    className="group bg-white rounded-xl border border-gray-200 shadow-sm p-8 flex flex-col items-center gap-4 hover:border-mosque hover:shadow-md transition-all hover:-translate-y-1"
                >
                    <div className="w-14 h-14 rounded-full bg-mosque/10 flex items-center justify-center text-mosque group-hover:bg-mosque group-hover:text-white transition-all">
                        <span className="material-icons text-3xl">manage_accounts</span>
                    </div>
                    <div className="text-center">
                        <h2 className="text-lg font-bold text-nordic-dark group-hover:text-mosque transition-colors">{adminDict.manageUsers}</h2>
                        <p className="text-sm text-nordic-muted mt-1">{adminDict.manageUsersDesc}</p>
                    </div>
                </Link>
            </div>
        </div>
    )
}
