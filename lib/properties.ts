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
        category: row.category,
        beds: row.beds,
        baths: Number(row.baths),
        area: Number(row.area),
        yearBuilt: row.year_built,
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
        .eq('is_active', true)
        .order('created_at', { ascending: true })
        .limit(2);

    if (error) {
        console.error('Error fetching featured properties:', error);
        return [];
    }

    return (data ?? []).map(mapRow);
}

export interface PropertyFilters {
    query?: string;
    minPrice?: number;
    maxPrice?: number;
    type?: string;
    beds?: number;
    baths?: number;
    amenities?: string[];
}

export interface PaginatedProperties {
    properties: Property[];
    totalCount: number;
    totalPages: number;
    currentPage: number;
}

export async function getNewProperties(
    page: number = 1,
    pageSize: number = 6,
    filters?: PropertyFilters
): Promise<PaginatedProperties> {
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase
        .from('properties')
        .select('*', { count: 'exact' })
        .eq('is_featured', false)
        .eq('is_active', true);

    if (filters) {
        if (filters.query) {
            // Search either location or title
            query = query.or(`location.ilike.%${filters.query}%,title.ilike.%${filters.query}%`);
        }
        if (filters.minPrice !== undefined) {
            query = query.gte('price', filters.minPrice);
        }
        if (filters.maxPrice !== undefined) {
            query = query.lte('price', filters.maxPrice);
        }
        if (filters.type) {
            // Check if it matches the property_type enum
            if (filters.type === 'SALE' || filters.type === 'RENT') {
                query = query.eq('type', filters.type);
            } else if (filters.type !== 'Any Type') {
                // Fallback for "House", "Apartment", "Villa", "Condo"
                query = query.or(`title.ilike.%${filters.type}%,description.ilike.%${filters.type}%`);
            }
        }
        if (filters.beds !== undefined && filters.beds > 0) {
            query = query.gte('beds', filters.beds);
        }
        if (filters.baths !== undefined && filters.baths > 0) {
            query = query.gte('baths', filters.baths);
        }
        if (filters.amenities && filters.amenities.length > 0) {
            query = query.contains('amenities', filters.amenities);
        }
    }

    // Modifiers must be applied AFTER filters
    const { data, count, error } = await query
        .order('created_at', { ascending: true })
        .range(from, to);

    if (error) {
        console.error('Error fetching new properties:', error.message, error.details, error.hint, error);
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
        .eq('is_active', true)
        .single();

    if (error) {
        console.error('Error fetching property by slug:', error);
        return null;
    }

    return data ? mapRow(data) : null;
}
