import { Property } from '@/lib/mock-data';
import { PropertyCard } from './PropertyCard';
import { Pagination } from './Pagination';
import Link from 'next/link';

interface NewInMarketProps {
    properties: Property[];
    currentPage: number;
    totalPages: number;
    totalCount: number;
    dict: Record<string, string>;
    cardDict: Record<string, string>;
}

export function NewInMarket({ properties, currentPage, totalPages, totalCount, dict, cardDict }: NewInMarketProps) {
    return (
        <section>
            <div className="flex items-end justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-light text-nordic-dark ">{dict.newInMarket}</h2>
                    <p className="text-nordic-muted mt-1 text-sm">{dict.newInMarketDesc}</p>
                </div>
                <div className="hidden md:flex bg-white p-1 rounded-lg">
                    <button className="px-4 py-1.5 rounded-md text-sm font-medium bg-nordic-dark text-white shadow-sm">{dict.all}</button>
                    <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark">{dict.buy}</button>
                    <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark">{dict.rent}</button>
                </div>
            </div>
            {properties.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 px-4 bg-white rounded-2xl border border-nordic-dark/5 shadow-sm">
                    <span className="material-icons text-5xl text-nordic-dark/20 mb-4">search_off</span>
                    <h3 className="text-xl font-medium text-nordic-dark mb-2">{dict.noProperties}</h3>
                    <p className="text-nordic-muted text-center max-w-sm mb-6">
                        {dict.noPropertiesDesc}
                    </p>
                    <Link
                        href="/"
                        className="px-6 py-2.5 bg-nordic-dark hover:bg-black text-white font-medium rounded-lg transition-colors shadow-sm"
                    >
                        {dict.clearAll}
                    </Link>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {properties.map((property) => (
                            <PropertyCard key={property.id} property={property} dict={cardDict} />
                        ))}
                    </div>
                    <Pagination currentPage={currentPage} totalPages={totalPages} totalCount={totalCount} />
                </>
            )}
        </section>
    );
}
