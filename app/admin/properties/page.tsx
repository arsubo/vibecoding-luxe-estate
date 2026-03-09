import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { PropertyActions } from './PropertyActions'
import { cookies } from 'next/headers'
import { getDictionary } from '@/lib/dictionaries'
import { FilterButton } from './FilterButton'

const ITEMS_PER_PAGE = 8
export const dynamic = 'force-dynamic'

export default async function AdminPropertiesPage({
    searchParams,
}: {
    searchParams: Promise<{
        page?: string;
        query?: string;
        minPrice?: string;
        maxPrice?: string;
        type?: string;
        beds?: string;
        baths?: string;
        amenities?: string;
    }>
}) {
    const cookieStore = await cookies()
    const locale = cookieStore.get('LOCALE')?.value || 'en'
    const dict = await getDictionary(locale)
    const adminDict = dict.admin.properties

    const {
        page: pageStr,
        query: q,
        minPrice,
        maxPrice,
        type,
        beds,
        baths,
        amenities
    } = await searchParams

    const page = Math.max(1, parseInt(pageStr || '1', 10))
    const from = (page - 1) * ITEMS_PER_PAGE
    const to = from + ITEMS_PER_PAGE - 1

    const supabase = await createClient()

    // ── Queries for Stats (Global context) ──
    const [
        { count: totalCount },
        { count: saleCount },
        { count: rentCount },
        { count: inactiveCount },
    ] = await Promise.all([
        supabase.from('properties').select('*', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('properties').select('*', { count: 'exact', head: true }).eq('type', 'sale').eq('is_active', true),
        supabase.from('properties').select('*', { count: 'exact', head: true }).eq('type', 'rent').eq('is_active', true),
        supabase.from('properties').select('*', { count: 'exact', head: true }).eq('is_active', false),
    ])

    // ── Main Query with Dynamic Filters ──
    let query = supabase
        .from('properties')
        .select('id, title, location, price, price_formatted, type, beds, baths, area, badge, images, slug, is_featured, is_active, created_at', { count: 'exact' })

    if (q) {
        query = query.or(`location.ilike.%${q}%,title.ilike.%${q}%`)
    }
    if (minPrice) {
        query = query.gte('price', parseInt(minPrice, 10))
    }
    if (maxPrice) {
        query = query.lte('price', parseInt(maxPrice, 10))
    }
    if (type && type !== 'Any Type') {
        if (type === 'SALE' || type === 'RENT') {
            query = query.eq('type', type.toLowerCase())
        } else {
            query = query.or(`title.ilike.%${type}%,description.ilike.%${type}%`)
        }
    }
    if (beds && beds !== '0') {
        query = query.gte('beds', parseInt(beds, 10))
    }
    if (baths && baths !== '0') {
        query = query.gte('baths', parseInt(baths, 10))
    }
    if (amenities) {
        const amenityList = amenities.split(',').filter(Boolean)
        if (amenityList.length > 0) {
            query = query.contains('amenities', amenityList)
        }
    }

    const { data: properties, count: filteredCount, error } = await query
        .order('created_at', { ascending: false })
        .range(from, to)

    if (error) console.error('[admin/properties] Fetch error:', error.message)

    const totalResults = filteredCount || 0
    const totalPages = Math.ceil(totalResults / ITEMS_PER_PAGE)

    return (
        <div className="space-y-6">

            {/* ── Header ── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-nordic-dark tracking-tight">{adminDict.title}</h1>
                    <p className="text-nordic-muted mt-1 text-sm">{adminDict.subtitle}</p>
                </div>
                <div className="flex items-center gap-3">
                    <FilterButton
                        dict={dict.hero}
                        filtersDict={dict.filters}
                        propertyTypes={dict.propertyTypes}
                        amenitiesDict={dict.amenities}
                    />
                    {/* Placeholder — add /admin/properties/new when ready */}
                    <Link
                        href="/admin/properties/new"
                        className="bg-mosque hover:bg-mosque/90 text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-md transition-all hover:-translate-y-0.5 inline-flex items-center gap-2"
                    >
                        <span className="material-icons text-base">add</span>
                        {adminDict.addNew}
                    </Link>
                </div>
            </div>

            {/* ── Stat Cards ── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <StatCard icon="apartment" label={adminDict.stats.total} value={totalCount || 0} iconClass="bg-mosque/10 text-mosque" />
                <StatCard icon="sell" label={adminDict.stats.sale} value={saleCount || 0} iconClass="bg-[#D9ECC8] text-mosque" />
                <StatCard icon="key" label={adminDict.stats.rent} value={rentCount || 0} iconClass="bg-blue-50 text-blue-600" />
                <StatCard icon="visibility_off" label={adminDict.stats.inactive} value={inactiveCount || 0} iconClass="bg-red-50 text-red-400" />
            </div>

            {/* ── Property List ── */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

                {/* Table header */}
                <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <div className="col-span-6">{adminDict.table.details}</div>
                    <div className="col-span-2">{adminDict.table.price}</div>
                    <div className="col-span-2">{adminDict.table.type}</div>
                    <div className="col-span-2 text-right">{adminDict.table.actions}</div>
                </div>

                {/* Rows */}
                {properties && properties.length > 0 ? (
                    properties.map((property, idx) => (
                        <div
                            key={property.id}
                            className={`group grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-5 hover:bg-background-light transition-colors items-center ${idx < properties.length - 1 ? 'border-b border-gray-100' : ''} ${!property.is_active ? 'opacity-50 bg-gray-50/60' : ''}`}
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
                                    <div className="flex items-center gap-2">
                                        <Link href={`/properties/${property.slug}`} target="_blank">
                                            <h3 className="text-base font-bold text-nordic-dark group-hover:text-mosque transition-colors line-clamp-1">
                                                {property.title}
                                            </h3>
                                        </Link>
                                        {!property.is_active && (
                                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-100 text-red-600 border border-red-200 flex-shrink-0">
                                                <span className="material-icons text-[10px] mr-0.5">visibility_off</span>
                                                {adminDict.inactive}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-nordic-muted mt-0.5 truncate">{property.location}</p>
                                    <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                                        <span className="flex items-center gap-1">
                                            <span className="material-icons text-[14px]">bed</span>
                                            {property.beds} {adminDict.table.beds}
                                        </span>
                                        <span className="w-1 h-1 rounded-full bg-gray-300" />
                                        <span className="flex items-center gap-1">
                                            <span className="material-icons text-[14px]">bathtub</span>
                                            {property.baths} {adminDict.table.baths}
                                        </span>
                                        <span className="w-1 h-1 rounded-full bg-gray-300" />
                                        <span>{Number(property.area).toLocaleString()} {adminDict.table.sqft}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Price */}
                            <div className="col-span-6 md:col-span-2">
                                <div className="text-base font-semibold text-nordic-dark">
                                    {property.price_formatted || `$${Number(property.price).toLocaleString()}`}
                                </div>
                                {property.is_featured && (
                                    <div className="text-xs text-mosque font-medium mt-0.5">★ {adminDict.table.featured}</div>
                                )}
                            </div>

                            {/* Type Badge */}
                            <div className="col-span-6 md:col-span-2">
                                <TypeBadge type={property.type} badge={property.badge} dict={adminDict} />
                            </div>

                            {/* Actions */}
                            <div className="col-span-12 md:col-span-2">
                                <PropertyActions
                                    propertyId={property.id}
                                    slug={property.slug}
                                    isActive={property.is_active ?? true}
                                    dict={adminDict}
                                />
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="px-6 py-20 text-center text-gray-500">
                        <span className="material-icons text-5xl text-gray-200 mb-3 block">apartment</span>
                        <p className="font-medium">{adminDict.noProperties}</p>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50">
                        <div className="text-sm text-gray-500">
                            {adminDict.pagination
                                .replace('{from}', (from + 1).toString())
                                .replace('{to}', Math.min(to + 1, totalResults).toString())
                                .replace('{total}', totalResults.toString())}
                        </div>
                        <div className="flex gap-2">
                            {page > 1 && (
                                <Link
                                    href={`?page=${page - 1}${q ? `&query=${q}` : ''}${minPrice ? `&minPrice=${minPrice}` : ''}${maxPrice ? `&maxPrice=${maxPrice}` : ''}${type ? `&type=${type}` : ''}${beds ? `&beds=${beds}` : ''}${baths ? `&baths=${baths}` : ''}${amenities ? `&amenities=${amenities}` : ''}`}
                                    className="px-3 py-1 text-sm border border-gray-200 rounded-md text-gray-600 hover:bg-white transition-colors"
                                >
                                    {adminDict.prev}
                                </Link>
                            )}
                            {page < totalPages && (
                                <Link
                                    href={`?page=${page + 1}${q ? `&query=${q}` : ''}${minPrice ? `&minPrice=${minPrice}` : ''}${maxPrice ? `&maxPrice=${maxPrice}` : ''}${type ? `&type=${type}` : ''}${beds ? `&beds=${beds}` : ''}${baths ? `&baths=${baths}` : ''}${amenities ? `&amenities=${amenities}` : ''}`}
                                    className="px-3 py-1 text-sm border border-gray-200 rounded-md text-gray-600 hover:bg-white transition-colors"
                                >
                                    {adminDict.next}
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

function TypeBadge({ type, badge, dict }: { type: string; badge?: string | null; dict: any }) {
    const label = badge || (type === 'sale' ? dict.stats.sale : dict.stats.rent)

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
