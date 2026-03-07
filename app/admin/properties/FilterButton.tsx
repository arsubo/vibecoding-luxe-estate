'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { FilterModal } from '@/components/FilterModal';

interface FilterButtonProps {
    dict: Record<string, string>;
    propertyTypes: Record<string, string>;
    filtersDict: Record<string, string>;
    amenitiesDict: Record<string, string>;
}

export function FilterButton({ dict, propertyTypes, filtersDict, amenitiesDict }: FilterButtonProps) {
    const searchParams = useSearchParams();
    const [isFilterOpen, setIsFilterOpen] = useState(false);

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

    return (
        <div className="relative group flex items-center">
            <button
                onClick={() => setIsFilterOpen(true)}
                className={`whitespace-nowrap flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all border ${hasFilters
                    ? 'bg-mosque text-white hover:bg-mosque/90 shadow-md border-mosque'
                    : 'bg-white text-nordic-dark hover:bg-black/5 border-gray-200'
                    }`}
            >
                <span className="material-icons text-base">tune</span>
                {dict.filters}
                {hasFilters && (
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white text-mosque text-[10px] font-bold">
                        {activeFiltersCount}
                    </span>
                )}
            </button>

            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 md:group-hover:opacity-100 transition-opacity z-[100] pointer-events-none shadow-xl border border-gray-700">
                {hasFilters
                    ? (activeFiltersCount === 1 ? dict.filtersSelected.replace('{count}', activeFiltersCount.toString()) : dict.filtersSelectedPlural.replace('{count}', activeFiltersCount.toString()))
                    : dict.noFiltersSelected}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-b-gray-900"></div>
            </div>

            <FilterModal
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                filtersDict={filtersDict}
                propertyTypes={propertyTypes}
                amenitiesDict={amenitiesDict}
                targetPath="/admin/properties"
            />
        </div>
    );
}
