'use client'

import { useState, useTransition } from 'react'
import { updateUserRole } from '@/app/actions/admin-actions'

export default function UserRoleRow({ user }: { user: any }) {
    const [isPending, startTransition] = useTransition()
    const [currentRole, setCurrentRole] = useState(user.role)

    const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newRole = e.target.value
        setCurrentRole(newRole)

        startTransition(async () => {
            const res = await updateUserRole(user.id, newRole)
            if (!res.success) {
                alert(`Failed to update role: ${res.error}`)
                setCurrentRole(user.role) // Revert on failure
            }
        })
    }

    const dateStr = new Date(user.created_at).toLocaleDateString()

    return (
        <tr className="hover:bg-gray-50 transition-colors">
            <td className="p-4 text-sm text-gray-500 font-mono truncate max-w-[120px]" title={user.id}>
                {user.id.substring(0, 8)}...
            </td>
            <td className="p-4 text-sm text-gray-900 font-medium">
                {user.email || 'N/A'}
            </td>
            <td className="p-4 text-sm text-gray-600">
                {dateStr}
            </td>
            <td className="p-4 text-sm text-right flex justify-end items-center gap-3">
                {isPending && <span className="text-xs text-mosque animate-pulse">Updating...</span>}
                <select
                    value={currentRole}
                    onChange={handleRoleChange}
                    disabled={isPending}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-mosque focus:border-mosque block w-32 p-2 disabled:opacity-50"
                >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>
            </td>
        </tr>
    )
}
