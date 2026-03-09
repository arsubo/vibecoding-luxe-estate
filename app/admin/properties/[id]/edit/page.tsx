import PropertyForm from '@/components/admin/PropertyForm';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Property } from '@/lib/mock-data';
import { getDictionary } from '@/lib/dictionaries';
import { cookies } from 'next/headers';

// Helper to fetch property (similar to lib/properties.ts but using ID)
async function getPropertyById(id: string): Promise<Property | null> {
    const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('id', id)
        .single();

    if (error || !data) return null;

    return {
        id: data.id,
        title: data.title,
        location: data.location,
        price: Number(data.price),
        priceFormatted: data.price_formatted,
        type: data.type,
        category: data.category,
        beds: data.beds,
        baths: Number(data.baths),
        area: Number(data.area),
        yearBuilt: data.year_built,
        badge: data.badge ?? undefined,
        isFeatured: data.is_featured,
        slug: data.slug,
        images: data.images ?? [],
        lat: data.lat ? Number(data.lat) : 37.4419,
        lng: data.lng ? Number(data.lng) : -122.1430,
        garage: data.garage ?? 2,
        description: data.description,
        amenities: data.amenities ?? [],
        agentName: data.agent_name,
        agentPhoto: data.agent_photo,
        agentPhone: data.agent_phone,
        agentEmail: data.agent_email,
    };
}

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const property = await getPropertyById(id);

    const cookieStore = await cookies();
    const locale = cookieStore.get('LOCALE')?.value || 'en';
    const dict = await getDictionary(locale);

    if (!property) {
        notFound();
    }

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 pb-8">
                <div className="space-y-4">
                    <nav aria-label="Breadcrumb" className="flex">
                        <ol className="flex items-center space-x-2 text-sm text-gray-500 font-medium">
                            <li><Link href="/admin/properties" className="hover:text-mosque transition-colors">Properties</Link></li>
                            <li><span className="material-icons text-xs text-gray-400">chevron_right</span></li>
                            <li aria-current="page" className="text-nordic">Edit Property</li>
                        </ol>
                    </nav>
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-nordic tracking-tight mb-2">Edit Property</h1>
                        <p className="text-base text-gray-500 max-w-2xl font-normal">
                            Update the details for "{property.title}".
                        </p>
                    </div>
                </div>
            </header>

            <PropertyForm mode="edit" property={property} dict={dict.admin.properties} />
        </main>
    );
}
