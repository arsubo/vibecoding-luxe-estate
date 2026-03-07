import { getFeaturedProperties } from '@/lib/properties';
import { PropertyCard } from './PropertyCard';
import Link from 'next/link';

interface FeaturedCollectionsProps {
    dict: Record<string, string>;
    cardDict: Record<string, string>;
}

export async function FeaturedCollections({ dict, cardDict }: FeaturedCollectionsProps) {
    const featuredProperties = await getFeaturedProperties();

    return (
        <section className="mb-16">
            <div className="flex items-end justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-light text-nordic-dark ">{dict.featured}</h2>
                    <p className="text-nordic-muted mt-1 text-sm">{dict.featuredDesc}</p>
                </div>
                <Link className="hidden sm:flex items-center gap-1 text-sm font-medium text-mosque hover:opacity-70 transition-opacity" href="#">
                    {dict.viewAll} <span className="material-icons text-sm">arrow_forward</span>
                </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} featured={true} dict={cardDict} />
                ))}
            </div>
        </section>
    );
}
