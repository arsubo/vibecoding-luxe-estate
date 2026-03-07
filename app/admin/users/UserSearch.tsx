'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function UserSearch({ placeholder }: { placeholder: string }) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [query, setQuery] = useState(searchParams.get('query') || '')

    useEffect(() => {
        // If query is already in sync with URL, do nothing
        if (query === (searchParams.get('query') || '')) return

        const timeoutId = setTimeout(() => {
            const params = new URLSearchParams(searchParams.toString())
            if (query) {
                params.set('query', query)
            } else {
                params.delete('query')
            }
            router.push(`/admin/users?${params.toString()}`)
        }, 300)

        return () => clearTimeout(timeoutId)
    }, [query, router, searchParams])

    return (
        <div className="relative w-full max-w-md">
            <span className="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-nordic-dark/30 text-xl">search</span>
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-mosque/5 focus:border-mosque transition-all shadow-sm placeholder:text-nordic-dark/20 text-nordic-dark"
            />
        </div>
    )
}
