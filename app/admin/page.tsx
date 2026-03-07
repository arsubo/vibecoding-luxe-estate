import { createClient } from '@/utils/supabase/server'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
    const supabase = await createClient()

    const { data: properties, error } = await supabase
        .from('properties')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching properties', error)
    }

    return (
        <div className="w-full max-w-6xl mx-auto space-y-6">
            <header>
                <h1 className="text-3xl font-bold text-gray-900 font-serif">Properties Dashboard</h1>
                <p className="text-gray-600 mt-2">View all registered real estate properties.</p>
            </header>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto w-full">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="p-4 text-sm font-semibold text-gray-600">ID</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Title</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Price</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Location</th>
                                <th className="p-4 text-sm font-semibold text-gray-600">Type</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {properties && properties.length > 0 ? (
                                properties.map((property) => (
                                    <tr key={property.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4 text-sm text-gray-500 font-mono truncate max-w-[120px]" title={property.id}>
                                            {property.id.substring(0, 8)}...
                                        </td>
                                        <td className="p-4 text-sm text-gray-900 font-medium">
                                            {property.title}
                                        </td>
                                        <td className="p-4 text-sm text-gray-600">
                                            ${property.price.toLocaleString()}
                                        </td>
                                        <td className="p-4 text-sm text-gray-600">
                                            {property.location}
                                        </td>
                                        <td className="p-4 text-sm text-gray-600 capitalize">
                                            {property.type}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-500">
                                        No properties found.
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
