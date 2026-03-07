import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { PropertyActions } from './PropertyActions'

const ITEMS_PER_PAGE = 8
export const dynamic = 'force-dynamic'

export default async function AdminPropertiesPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string }>
}) {
    const { page: pageStr } = await searchParams
    const page = Math.max(1, parseInt(pageStr || '1', 10))
    const from = (page - 1) * ITEMS_PER_PAGE
    const to = from + ITEMS_PER_PAGE - 1

    const supabase = await createClient()

    // Parallel stats queries
    const [
        { count: totalCount },
        { count: saleCount },
        { count: rentCount },
    ] = await Promise.all([
        supabase.from('properties').select('*', { count: 'exact', head: true }),
        supabase.from('properties').select('*', { count: 'exact', head: true }).eq('type', 'sale'),
        supabase.from('properties').select('*', { count: 'exact', head: true }).eq('type', 'rent'),
    ])

    // Paginated property list
    const { data: properties, error } = await supabase
        .from('properties')
        .select('id, title, location, price, price_formatted, type, beds, baths, area, badge, images, slug, is_featured, created_at')
        .order('created_at', { ascending: false })
        .range(from, to)

    if (error) console.error('[admin/properties] Fetch error:', error.message)

    const totalPages = Math.ceil((totalCount || 0) / ITEMS_PER_PAGE)

    return (
        <div className="space-y-6">

            {/* ── Header ── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-nordic-dark tracking-tight">Properties</h1>
                    <p className="text-nordic-muted mt-1 text-sm">Manage your portfolio and track performance.</p>
                </div>
                <div className="flex items-center gap-3">
                    {/* Placeholder — add /admin/properties/new when ready */}
                    <button className="bg-mosque hover:bg-mosque/90 text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-md transition-all hover:-translate-y-0.5 inline-flex items-center gap-2">
                        <span className="material-icons text-base">add</span>
                        Add New Property
                    </button>
                </div>
            </div>

            {/* ── Stat Cards ── */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatCard icon="apartment" label="Total Listings" value={totalCount || 0} iconClass="bg-mosque/10 text-mosque" />
                <StatCard icon="sell" label="For Sale" value={saleCount || 0} iconClass="bg-[#D9ECC8] text-mosque" />
                <StatCard icon="key" label="For Rent" value={rentCount || 0} iconClass="bg-blue-50 text-blue-600" />
            </div>

            {/* ── Property List ── */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

                {/* Table header */}
                <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <div className="col-span-6">Property Details</div>
                    <div className="col-span-2">Price</div>
                    <div className="col-span-2">Type</div>
                    <div className="col-span-2 text-right">Actions</div>
                </div>

                {/* Rows */}
                {properties && properties.length > 0 ? (
                    properties.map((property, idx) => (
                        <div
                            key={property.id}
                            className={`group grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-5 hover:bg-background-light transition-colors items-center ${idx < properties.length - 1 ? 'border-b border-gray-100' : ''
                                }`}
                        >
                            {/* Property Details */}
                            <div className="col-span-12 md:col-span-6 flex gap-4 items-center">
                                <div className="relative h-20 w-28 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200">
                                    {property.images?.[0] && (
                                        <img
                                            src={property.images[0]}
                                            alt={property.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    )}
                                </div>
                                <div className="min-w-0">
                                    <Link href={`/properties/${property.slug}`} target="_blank">
                                        <h3 className="text-base font-bold text-nordic-dark group-hover:text-mosque transition-colors line-clamp-1">
                                            {property.title}
                                        </h3>
                                    </Link>
                                    <p className="text-sm text-nordic-muted mt-0.5 truncate">{property.location}</p>
                                    <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                                        <span className="flex items-center gap-1">
                                            <span className="material-icons text-[14px]">bed</span>
                                            {property.beds} Beds
                                        </span>
                                        <span className="w-1 h-1 rounded-full bg-gray-300" />
                                        <span className="flex items-center gap-1">
                                            <span className="material-icons text-[14px]">bathtub</span>
                                            {property.baths} Baths
                                        </span>
                                        <span className="w-1 h-1 rounded-full bg-gray-300" />
                                        <span>{Number(property.area).toLocaleString()} sqft</span>
                                    </div>
                                </div>
                            </div>

                            {/* Price */}
                            <div className="col-span-6 md:col-span-2">
                                <div className="text-base font-semibold text-nordic-dark">
                                    {property.price_formatted || `$${Number(property.price).toLocaleString()}`}
                                </div>
                                {property.is_featured && (
                                    <div className="text-xs text-mosque font-medium mt-0.5">★ Featured</div>
                                )}
                            </div>

                            {/* Type Badge */}
                            <div className="col-span-6 md:col-span-2">
                                <TypeBadge type={property.type} badge={property.badge} />
                            </div>

                            {/* Actions */}
                            <div className="col-span-12 md:col-span-2">
                                <PropertyActions propertyId={property.id} slug={property.slug} />
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="px-6 py-20 text-center text-gray-500">
                        <span className="material-icons text-5xl text-gray-200 mb-3 block">apartment</span>
                        <p className="font-medium">No properties found</p>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50">
                        <div className="text-sm text-gray-500">
                            Showing{' '}
                            <span className="font-medium text-nordic-dark">{from + 1}</span>
                            {' '}to{' '}
                            <span className="font-medium text-nordic-dark">
                                {Math.min(to + 1, totalCount || 0)}
                            </span>
                            {' '}of{' '}
                            <span className="font-medium text-nordic-dark">{totalCount || 0}</span> results
                        </div>
                        <div className="flex gap-2">
                            {page > 1 && (
                                <Link
                                    href={`?page=${page - 1}`}
                                    className="px-3 py-1 text-sm border border-gray-200 rounded-md text-gray-600 hover:bg-white transition-colors"
                                >
                                    Previous
                                </Link>
                            )}
                            {page < totalPages && (
                                <Link
                                    href={`?page=${page + 1}`}
                                    className="px-3 py-1 text-sm border border-gray-200 rounded-md text-gray-600 hover:bg-white transition-colors"
                                >
                                    Next
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

// ── Sub-components ────────────────────────────────────────────────────────────

function StatCard({
    icon, label, value, iconClass,
}: { icon: string; label: string; value: number; iconClass: string }) {
    return (
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">{label}</p>
                <p className="text-2xl font-bold text-nordic-dark mt-1">{value}</p>
            </div>
            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${iconClass}`}>
                <span className="material-icons">{icon}</span>
            </div>
        </div>
    )
}

function TypeBadge({ type, badge }: { type: string; badge?: string | null }) {
    const label = badge || (type === 'sale' ? 'For Sale' : 'For Rent')

    if (type === 'sale') {
        return (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#D9ECC8] text-mosque border border-mosque/10">
                <span className="w-1.5 h-1.5 rounded-full bg-mosque mr-1.5" />
                {label}
            </span>
        )
    }
    return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-1.5" />
            {label}
        </span>
    )
}
