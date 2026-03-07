'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function AdminNavLinks({ dict }: { dict: any }) {
    const pathname = usePathname()

    const navLinks = [
        { href: '/admin', label: dict.dashboard, exact: true },
        { href: '/admin/properties', label: dict.properties, exact: false },
        { href: '/admin/users', label: dict.users, exact: false },
    ]

    return (
        <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label, exact }) => {
                const isActive = exact ? pathname === href : pathname.startsWith(href)
                return (
                    <Link
                        key={href}
                        href={href}
                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors border-b-2
                            ${isActive
                                ? 'text-mosque border-mosque bg-mosque/5'
                                : 'text-nordic-dark/60 border-transparent hover:text-mosque hover:bg-mosque/5'
                            }`}
                    >
                        {label}
                    </Link>
                )
            })}
        </div>
    )
}
