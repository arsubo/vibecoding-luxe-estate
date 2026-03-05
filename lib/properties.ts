import { supabase } from './supabase';
import { Property } from './mock-data';

// Maps snake_case DB row to camelCase Property interface
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRow(row: any): Property {
    return {
        id: row.id,
        title: row.title,
        location: row.location,
        price: Number(row.price),
        priceFormatted: row.price_formatted,
        type: row.type,
        beds: row.beds,
        baths: Number(row.baths),
        area: Number(row.area),
        badge: row.badge ?? undefined,
        isFeatured: row.is_featured,
        slug: row.slug,
        images: row.images ?? [],
        lat: row.lat ? Number(row.lat) : 37.4419,
        lng: row.lng ? Number(row.lng) : -122.1430,
        garage: row.garage ?? 2,
        description: row.description,
        amenities: row.amenities ?? [],
        agentName: row.agent_name,
        agentPhoto: row.agent_photo,
        agentPhone: row.agent_phone,
        agentEmail: row.agent_email,
    };
}

export async function getFeaturedProperties(): Promise<Property[]> {
    const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('is_featured', true)
        .order('created_at', { ascending: true });

    if (error) {
        console.error('Error fetching featured properties:', error);
        return [];
    }

    return (data ?? []).map(mapRow);
}

export interface PaginatedProperties {
    properties: Property[];
    totalCount: number;
    totalPages: number;
    currentPage: number;
}

export async function getNewProperties(
    page: number = 1,
    pageSize: number = 6
): Promise<PaginatedProperties> {
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const { data, count, error } = await supabase
        .from('properties')
        .select('*', { count: 'exact' })
        .eq('is_featured', false)
        .order('created_at', { ascending: true })
        .range(from, to);

    if (error) {
        console.error('Error fetching new properties:', error);
        return { properties: [], totalCount: 0, totalPages: 0, currentPage: page };
    }

    const totalCount = count ?? 0;
    const totalPages = Math.ceil(totalCount / pageSize);

    return {
        properties: (data ?? []).map(mapRow),
        totalCount,
        totalPages,
        currentPage: page,
    };
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
    const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error) {
        console.error('Error fetching property by slug:', error);
        return null;
    }

    return data ? mapRow(data) : null;
}
