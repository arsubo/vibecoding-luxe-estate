import { getAdminUsers } from '@/app/actions/admin-actions'
import UserCard from './UserRoleRow'
import { cookies } from 'next/headers'
import { getDictionary } from '@/lib/dictionaries'
import UserSearch from './UserSearch'

export const dynamic = 'force-dynamic'

export default async function AdminUsersPage({
    searchParams,
}: {
    searchParams: Promise<{ query?: string }>
}) {
    const cookieStore = await cookies()
    const locale = cookieStore.get('LOCALE')?.value || 'en'
    const dict = await getDictionary(locale)
    const adminDict = dict.admin.users

    const { query } = await searchParams
    const { data: users, error, success } = await getAdminUsers(query)

    if (!success) {
        return (
            <div className="p-6 bg-red-50 text-red-600 rounded-xl border border-red-100">
                <h2 className="text-xl font-bold mb-1">{adminDict.errorLoading}</h2>
                <p className="text-sm">{error}</p>
            </div>
        )
    }

    const totalUsers = users?.length ?? 0
    const adminCount = users?.filter((u: any) => u.role === 'admin').length ?? 0

    return (
        <div className="space-y-6">

            {/* ── Header ── */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-nordic-dark">{adminDict.title}</h1>
                    <p className="text-nordic-muted mt-1 text-sm">
                        {adminDict.subtitle} <span className="font-medium">{adminCount === 1 ? adminDict.adminCount.replace('{count}', adminCount.toString()) : adminDict.adminCountPlural.replace('{count}', adminCount.toString())}</span> · <span className="font-medium">{adminDict.totalCount.replace('{count}', totalUsers.toString())}</span>
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                    <UserSearch placeholder={adminDict.searchPlaceholder} />
                    <button className="w-full sm:w-auto bg-mosque hover:bg-mosque/90 text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-md transition-all hover:-translate-y-0.5 inline-flex items-center gap-2 whitespace-nowrap justify-center">
                        <span className="material-icons text-base">person_add</span>
                        {adminDict.addUser}
                    </button>
                </div>
            </div>

            {/* ── Column Labels ── */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-5 text-xs font-semibold uppercase tracking-wider text-nordic-dark/40">
                <div className="col-span-4">{adminDict.details}</div>
                <div className="col-span-3">{adminDict.roleStatus}</div>
                <div className="col-span-3">{adminDict.info}</div>
                <div className="col-span-2 text-right">{adminDict.actions}</div>
            </div>

            {/* ── Cards ── */}
            <div className="space-y-3">
                {users && users.length > 0 ? (
                    users.map((user: any) => (
                        <UserCard key={user.id} user={user} dict={adminDict} locale={locale} />
                    ))
                ) : (
                    <div className="py-20 text-center bg-white rounded-xl border border-gray-100">
                        <span className="material-icons text-5xl text-gray-200 mb-3 block">group</span>
                        <p className="text-nordic-muted font-medium">{adminDict.noUsers}</p>
                    </div>
                )}
            </div>

            {/* ── Footer count ── */}
            {totalUsers > 0 && (
                <p className="text-sm text-nordic-dark/50 text-center">
                    {totalUsers === 1 ? adminDict.showing.replace('{count}', totalUsers.toString()) : adminDict.showingPlural.replace('{count}', totalUsers.toString())}
                </p>
            )}
        </div>
    )
}
