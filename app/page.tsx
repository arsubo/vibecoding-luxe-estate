import { NavBar } from '@/components/NavBar';
import { HeroSection } from '@/components/HeroSection';
import { FeaturedCollections } from '@/components/FeaturedCollections';
import { NewInMarket } from '@/components/NewInMarket';
import { getNewProperties } from '@/lib/properties';
import { Suspense } from 'react';

const PAGE_SIZE = 6;

interface HomeProps {
    searchParams: Promise<{ page?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
    const params = await searchParams;
    const page = Math.max(1, parseInt(params.page ?? '1', 10) || 1);

    const { properties, totalPages, totalCount, currentPage } = await getNewProperties(page, PAGE_SIZE);

    return (
        <>
            <NavBar />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <HeroSection />
                <FeaturedCollections />
                <Suspense>
                    <NewInMarket
                        properties={properties}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalCount={totalCount}
                    />
                </Suspense>
            </main>
        </>
    );
}
