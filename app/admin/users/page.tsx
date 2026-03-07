import { getAdminUsers } from '@/app/actions/admin-actions'
import UserRoleRow from './UserRoleRow'

export const dynamic = 'force-dynamic'

export default async function AdminUsersPage() {
    const { data: users, error, success } = await getAdminUsers()

    if (!success) {
        return (
            <div className="p-6 bg-red-50 text-red-600 rounded-md">
                <h2 className="text-xl font-bold mb-2">Error loading users</h2>
                <p>{error}</p>
            </div>
        )
    }

    return (
        <div className="w-full max-w-6xl mx-auto space-y-6">
            <header>
                <h1 className="text-3xl font-bold text-gray-900 font-serif">Manage Users</h1>
                <p className="text-gray-600 mt-2">View and edit user roles across the platform. Assigning the admin role gives full access to this dashboard.</p>
            </header>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto w-full">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="p-4 text-sm font-semibold text-gray-600">User ID</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Email</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Created At</th>
                                <th className="p-4 text-sm font-semibold text-gray-600 text-right">Role</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {users && users.length > 0 ? (
                                users.map((user: any) => (
                                    <UserRoleRow
                                        key={user.id}
                                        user={user}
                                    />
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-gray-500">
                                        No users found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
