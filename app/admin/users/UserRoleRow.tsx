'use client'

import { useState, useTransition } from 'react'
import { updateUserRole } from '@/app/actions/admin-actions'

type User = { id: string; role: string; email: string; created_at: string }

function getNameFromEmail(email: string) {
    const local = email.split('@')[0]
    return local
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
}

function getAvatarUrl(email: string) {
    const name = encodeURIComponent(getNameFromEmail(email))
    return `https://ui-avatars.com/api/?name=${name}&background=006655&color=fff&bold=true&size=128`
}

export default function UserCard({ user, dict, locale }: { user: User; dict: any; locale: string }) {
    const [isPending, startTransition] = useTransition()
    const [currentRole, setCurrentRole] = useState(user.role)
    const [dropdownOpen, setDropdownOpen] = useState(false)

    const isAdmin = currentRole === 'admin'
    const name = getNameFromEmail(user.email)
    const shortId = user.id.substring(0, 8).toUpperCase()
    const joinDate = new Date(user.created_at).toLocaleDateString(locale === 'es' ? 'es-ES' : locale === 'fr' ? 'fr-FR' : 'en-US', {
        month: 'short', day: 'numeric', year: 'numeric',
    })

    const handleRoleChange = (newRole: string) => {
        setDropdownOpen(false)
        if (newRole === currentRole) return
        setCurrentRole(newRole)
        startTransition(async () => {
            const res = await updateUserRole(user.id, newRole)
            if (!res.success) {
                alert(`Failed to update role: ${res.error}`)
                setCurrentRole(user.role)
            }
        })
    }

    return (
        <div
            className={`group relative rounded-xl p-5 shadow-sm border transition-all duration-200
                ${isAdmin
                    ? 'bg-[#D9ECC8] border-transparent'
                    : 'bg-white border-gray-100 hover:bg-[#D9ECC8] hover:border-transparent'
                }`}
        >
            <div className="flex flex-col md:grid md:grid-cols-12 gap-4 items-center">

                {/* ── Col 4: User Details ── */}
                <div className="col-span-12 md:col-span-4 flex items-center w-full">
                    <div className="relative flex-shrink-0">
                        <img
                            src={getAvatarUrl(user.email)}
                            alt={name}
                            className="h-12 w-12 rounded-full object-cover border-2 border-white"
                        />
                        <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-400 ring-2 ring-white" />
                    </div>
                    <div className="ml-4 overflow-hidden">
                        <div className="text-sm font-bold text-nordic-dark truncate">{name}</div>
                        <div className="text-xs text-nordic-dark/60 truncate">{user.email}</div>
                        <div className={`mt-1 text-[10px] px-2 py-0.5 inline-block rounded text-nordic-dark/50
                            ${isAdmin ? 'bg-white/50' : 'bg-gray-50 group-hover:bg-white/50 transition-colors'}`}>
                            #{shortId}
                        </div>
                    </div>
                </div>

                {/* ── Col 3: Role & Status ── */}
                <div className="col-span-12 md:col-span-3 w-full flex items-center justify-between md:justify-start gap-4">
                    <RolePill role={currentRole} dict={dict} />
                    <div className="flex items-center text-xs text-nordic-dark/60">
                        <span className="material-icons text-[14px] mr-1 text-mosque">check_circle</span>
                        {dict.active}
                    </div>
                </div>

                {/* ── Col 3: Meta ── */}
                <div className="col-span-12 md:col-span-3 w-full grid grid-cols-2 gap-4">
                    <div>
                        <div className="text-[10px] uppercase tracking-wider text-nordic-dark/40">{dict.joined}</div>
                        <div className="text-sm font-semibold text-nordic-dark">{joinDate}</div>
                    </div>
                    <div>
                        <div className="text-[10px] uppercase tracking-wider text-nordic-dark/40">{dict.access}</div>
                        <div className="text-sm font-semibold text-nordic-dark capitalize">
                            {currentRole === 'admin' ? dict.roles.admin : dict.roles.user}
                        </div>
                    </div>
                </div>

                {/* ── Col 2: Actions ── */}
                <div className="col-span-12 md:col-span-2 w-full flex justify-end relative">
                    <button
                        onClick={() => setDropdownOpen((o) => !o)}
                        disabled={isPending}
                        className={`inline-flex items-center px-4 py-2 text-xs font-medium rounded-lg w-full md:w-auto justify-center
                            transition-colors focus:outline-none disabled:opacity-50
                            ${isAdmin
                                ? 'bg-mosque text-white shadow-md hover:bg-mosque/90'
                                : 'border border-gray-200 bg-transparent text-nordic-dark/70 hover:border-nordic-dark hover:text-nordic-dark group-hover:bg-white group-hover:shadow-sm'
                            }`}
                    >
                        {isPending ? dict.updating : dict.changeRole}
                        <span className="material-icons text-[16px] ml-2">
                            {dropdownOpen ? 'expand_less' : 'expand_more'}
                        </span>
                    </button>

                    {dropdownOpen && (
                        <>
                            {/* Backdrop to close */}
                            <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                            <div className="absolute top-full right-0 mt-2 w-48 rounded-lg shadow-lg bg-mosque
                                ring-1 ring-black/5 overflow-hidden z-50 origin-top-right">
                                <div className="py-1" role="menu">
                                    {['admin', 'user'].map((role) => (
                                        <button
                                            key={role}
                                            role="menuitem"
                                            onClick={() => handleRoleChange(role)}
                                            className={`w-full flex items-center px-4 py-3 text-xs transition-colors
                                                ${currentRole === role
                                                    ? 'bg-white/10 text-white font-medium'
                                                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                                                }`}
                                        >
                                            <span className="material-icons text-sm mr-3 text-white/50">
                                                {role === 'admin' ? 'shield' : 'person'}
                                            </span>
                                            <span className="capitalize">{role}</span>
                                            {currentRole === role && (
                                                <span className="material-icons text-xs ml-auto">check</span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

function RolePill({ role, dict }: { role: string; dict: any }) {
    if (role === 'admin') {
        return (
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-nordic-dark text-white">
                {dict.roles.admin}
            </span>
        )
    }
    return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-600">
            {dict.roles.user}
        </span>
    )
}
