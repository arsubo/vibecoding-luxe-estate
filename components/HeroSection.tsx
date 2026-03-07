'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FilterModal } from './FilterModal';

interface HeroSectionProps {
    dict: Record<string, string>;
    propertyTypes: Record<string, string>;
    filtersDict: Record<string, string>;
    amenitiesDict: Record<string, string>;
}

export function HeroSection({ dict, propertyTypes, filtersDict, amenitiesDict }: HeroSectionProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState(searchParams.get('query') || '');

    const handleSearch = () => {
        if (!searchQuery.trim()) {
            setSearchQuery('');
            router.push('/');
            return;
        }
        const params = new URLSearchParams(searchParams.toString());
        params.set('query', searchQuery.trim());
        params.delete('page');
        router.push(`/?${params.toString()}`);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleSearch();
    };

    const setQuickType = (type: string) => {
        if (type === 'All') {
            setSearchQuery('');
            router.push('/');
            return;
        }
        const params = new URLSearchParams(searchParams.toString());
        params.set('type', type);
        params.delete('page');
        router.push(`/?${params.toString()}`);
    };

    const getActiveFilterCount = () => {
        let count = 0;
        if (searchParams.get('query')) count++;
        if (searchParams.get('minPrice')) count++;
        if (searchParams.get('maxPrice')) count++;

        const pType = searchParams.get('type');
        if (pType && pType !== 'All' && pType !== 'Any Type') count++;

        const pBeds = searchParams.get('beds');
        if (pBeds && pBeds !== '0') count++;

        const pBaths = searchParams.get('baths');
        if (pBaths && pBaths !== '0') count++;

        const pAmenities = searchParams.get('amenities');
        if (pAmenities) count += pAmenities.split(',').filter(Boolean).length;

        return count;
    };

    const activeFiltersCount = getActiveFilterCount();
    const hasFilters = activeFiltersCount > 0;

    const currentType = searchParams.get('type') || 'All';
    const activeClass = "whitespace-nowrap px-5 py-2 rounded-full bg-nordic-dark text-white text-sm font-medium shadow-lg shadow-nordic-dark/10 transition-transform hover:-translate-y-0.5";
    const inactiveClass = "whitespace-nowrap px-5 py-2 rounded-full bg-white border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 text-sm font-medium transition-all hover:bg-mosque/5";

    return (
        <section className="py-12 md:py-16">
            <div className="max-w-3xl mx-auto text-center space-y-8">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-mosque leading-tight">
                    {dict.titleStart} <span className="relative inline-block">
                        <span className="relative z-10 font-medium">{dict.titleHighlight}</span>
                        <span className="absolute bottom-2 left-0 w-full h-3 bg-mosque/20 -rotate-1 z-0"></span>
                    </span>.
                </h1>
                <div className="relative group max-w-2xl mx-auto">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <span className="material-icons text-nordic-muted text-2xl group-focus-within:text-mosque transition-colors">search</span>
                    </div>
                    <input
                        className="block w-full pl-12 pr-32 py-4 rounded-xl border-none bg-white text-nordic-dark shadow-soft placeholder-nordic-muted/60 focus:ring-2 focus:ring-mosque focus:bg-white transition-all text-lg"
                        placeholder={dict.searchPlaceholder}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button
                        type="button"
                        onClick={handleSearch}
                        className="absolute inset-y-2 right-2 px-6 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-mosque/20 z-10 hover:shadow-mosque/30"
                    >
                        {dict.searchButton}
                    </button>
                </div>
                <div className="flex items-center justify-center gap-3 overflow-visible py-2 px-4 -mx-4 flex-wrap pb-8 -mb-8">
                    <button onClick={() => setQuickType('All')} className={currentType === 'All' ? activeClass : inactiveClass}>
                        {propertyTypes.all}
                    </button>
                    <button onClick={() => setQuickType('House')} className={currentType === 'House' ? activeClass : inactiveClass}>
                        {propertyTypes.house}
                    </button>
                    <button onClick={() => setQuickType('Apartment')} className={currentType === 'Apartment' ? activeClass : inactiveClass}>
                        {propertyTypes.apartment}
                    </button>
                    <button onClick={() => setQuickType('Villa')} className={currentType === 'Villa' ? activeClass : inactiveClass}>
                        {propertyTypes.villa}
                    </button>
                    <button onClick={() => setQuickType('Condo')} className={currentType === 'Condo' ? activeClass : inactiveClass}>
                        {propertyTypes.condo}
                    </button>
                    <div className="w-px h-6 bg-nordic-dark/10 mx-2 hidden sm:block"></div>
                    <div className="relative group flex items-center">
                        <button
                            onClick={() => setIsFilterOpen(true)}
                            className={`whitespace-nowrap flex items-center gap-1 px-4 py-2 rounded-full font-medium text-sm transition-colors border ${hasFilters
                                ? 'bg-mosque text-white hover:bg-mosque/90 shadow-md border-mosque'
                                : 'text-nordic-dark hover:bg-black/5 border-transparent'
                                }`}
                        >
                            <span className="material-icons text-base">tune</span> {dict.filters}
                        </button>

                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 md:group-hover:opacity-100 transition-opacity z-[100] pointer-events-none shadow-xl border border-gray-700">
                            {hasFilters ? (activeFiltersCount === 1 ? dict.filtersSelected.replace('{count}', activeFiltersCount.toString()) : dict.filtersSelectedPlural.replace('{count}', activeFiltersCount.toString())) : dict.noFiltersSelected}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-b-gray-900"></div>
                        </div>
                    </div>
                </div>
            </div>

            <FilterModal
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                filtersDict={filtersDict}
                propertyTypes={propertyTypes}
                amenitiesDict={amenitiesDict}
            />
        </section>
    );
}
