'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { deleteProperty } from './actions'
import Link from 'next/link'

export function PropertyActions({ propertyId, slug, dict }: { propertyId: string; slug: string; dict: any }) {
    const [confirming, setConfirming] = useState(false)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleDelete = async () => {
        if (!confirming) {
            setConfirming(true)
            setTimeout(() => setConfirming(false), 3000)
            return
        }
        setLoading(true)
        await deleteProperty(propertyId)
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
            <button
                onClick={handleDelete}
                disabled={loading}
                className={`p-2 rounded-lg transition-all ${confirming
                    ? 'text-red-600 bg-red-50 ring-1 ring-red-200'
                    : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                    }`}
                title={confirming ? dict.confirmDelete : dict.delete}
            >
                {loading ? (
                    <span className="material-icons text-xl animate-spin">progress_activity</span>
                ) : confirming ? (
                    <span className="material-icons text-xl">warning</span>
                ) : (
                    <span className="material-icons text-xl">delete_outline</span>
                )}
            </button>
        </div>
    )
}
