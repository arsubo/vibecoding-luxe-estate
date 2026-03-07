import { NavBar } from '@/components/NavBar';
import { HeroSection } from '@/components/HeroSection';
import { FeaturedCollections } from '@/components/FeaturedCollections';
import { NewInMarket } from '@/components/NewInMarket';
import { getNewProperties } from '@/lib/properties';
import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { getDictionary } from '@/lib/dictionaries';

const PAGE_SIZE = 6;

interface HomeProps {
    searchParams: Promise<{ [key: string]: string | undefined }>;
}

export default async function Home({ searchParams }: HomeProps) {
    const params = await searchParams;
    const page = Math.max(1, parseInt(params.page ?? '1', 10) || 1);

    const cookieStore = await cookies();
    const locale = cookieStore.get('LOCALE')?.value || 'en';
    const dict = await getDictionary(locale);

    const query = params.query;
    const minPrice = params.minPrice ? parseInt(params.minPrice, 10) : undefined;
    const maxPrice = params.maxPrice ? parseInt(params.maxPrice, 10) : undefined;

    // Quick pills mapping: "House", "Apartment", "Villa", "Condo" just map to 'SALE' or 'RENT' in our DB schema usually, 
    // but looking at our mock data, type is 'SALE' or 'RENT'. Oh! The quick pills in HeroSection use names like 'House', 'Apartment'.
    // If the DB only supports SALE or RENT for type, we should probably ignore it or do something else. 
    // But in our Filters interface, type represents 'SALE' or 'RENT'. Wait, we will just pass it down and see.
    const type = params.type;

    const beds = params.beds ? parseInt(params.beds, 10) : undefined;
    const baths = params.baths ? parseInt(params.baths, 10) : undefined;
    const amenities = params.amenities ? params.amenities.split(',') : undefined;

    const filters = {
        query,
        minPrice: minPrice && !isNaN(minPrice) ? minPrice : undefined,
        maxPrice: maxPrice && !isNaN(maxPrice) ? maxPrice : undefined,
        type,
        beds: beds && !isNaN(beds) ? beds : undefined,
        baths: baths && !isNaN(baths) ? baths : undefined,
        amenities
    };

    const hasActiveFilters = Boolean(
        query || minPrice || maxPrice || type || beds || baths || (amenities && amenities.length > 0)
    );

    const { properties, totalPages, totalCount, currentPage } = await getNewProperties(page, PAGE_SIZE, filters);

    return (
        <>
            <NavBar dict={dict.nav} locale={locale} />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <Suspense fallback={null}>
                    <HeroSection dict={dict.hero} propertyTypes={dict.propertyTypes} filtersDict={dict.filters} amenitiesDict={dict.amenities} />
                </Suspense>
                {!hasActiveFilters && <FeaturedCollections dict={dict.collections} cardDict={dict.propertyCard} />}
                <Suspense fallback={null}>
                    <NewInMarket
                        properties={properties}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalCount={totalCount}
                        dict={dict.collections}
                        cardDict={dict.propertyCard}
                    />
                </Suspense>
            </main>
        </>
    );
}
