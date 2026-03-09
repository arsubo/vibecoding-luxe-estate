'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { togglePropertyActive } from './actions'
import Link from 'next/link'

export function PropertyActions({
    propertyId,
    slug,
    isActive,
    dict,
}: {
    propertyId: string
    slug: string
    isActive: boolean
    dict: any
}) {
    const [confirming, setConfirming] = useState(false)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleToggle = async () => {
        // Only require double-click confirmation when deactivating
        if (isActive && !confirming) {
            setConfirming(true)
            setTimeout(() => setConfirming(false), 3000)
            return
        }
        setLoading(true)
        await togglePropertyActive(propertyId, isActive)
        setLoading(false)
        router.refresh()
    }

    return (
        <div className="flex items-center justify-end gap-1">
            <Link
                href={`/properties/${slug}`}
                target="_blank"
                className="p-2 rounded-lg text-gray-400 hover:text-mosque hover:bg-[#D9ECC8]/40 transition-all"
                title={dict.view}
            >
                <span className="material-icons text-xl">open_in_new</span>
            </Link>
            <Link
                href={`/admin/properties/${propertyId}/edit`}
                className="p-2 rounded-lg text-gray-400 hover:text-mosque hover:bg-[#D9ECC8]/40 transition-all"
                title={dict.edit}
            >
                <span className="material-icons text-xl">edit</span>
            </Link>

            {/* Activate / Deactivate toggle */}
            <button
                onClick={handleToggle}
                disabled={loading}
                className={`p-2 rounded-lg transition-all ${loading
                        ? 'text-gray-300 cursor-not-allowed'
                        : confirming
                            ? 'text-red-600 bg-red-50 ring-1 ring-red-200'
                            : isActive
                                ? 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                                : 'text-green-600 bg-green-50 hover:bg-green-100'
                    }`}
                title={
                    loading
                        ? '...'
                        : confirming
                            ? dict.confirmDeactivate
                            : isActive
                                ? dict.deactivate
                                : dict.activate
                }
            >
                {loading ? (
                    <span className="material-icons text-xl animate-spin">progress_activity</span>
                ) : confirming ? (
                    <span className="material-icons text-xl">warning</span>
                ) : isActive ? (
                    <span className="material-icons text-xl">visibility_off</span>
                ) : (
                    <span className="material-icons text-xl">visibility</span>
                )}
            </button>
        </div>
    )
}
