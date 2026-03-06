'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FilterModal } from './FilterModal';

export function HeroSection() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState(searchParams.get('query') || '');

    const handleSearch = () => {
        const params = new URLSearchParams(searchParams.toString());
        if (searchQuery) {
            params.set('query', searchQuery);
        } else {
            params.delete('query');
        }
        params.delete('page');
        router.push(`/?${params.toString()}`);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleSearch();
    };

    const setQuickType = (type: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (type === 'All') {
            params.delete('type');
        } else {
            params.set('type', type);
        }
        params.delete('page');
        router.push(`/?${params.toString()}`);
    };

    const currentType = searchParams.get('type') || 'All';
    const activeClass = "whitespace-nowrap px-5 py-2 rounded-full bg-nordic-dark text-white text-sm font-medium shadow-lg shadow-nordic-dark/10 transition-transform hover:-translate-y-0.5";
    const inactiveClass = "whitespace-nowrap px-5 py-2 rounded-full bg-white border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 text-sm font-medium transition-all hover:bg-mosque/5";

    return (
        <section className="py-12 md:py-16">
            <div className="max-w-3xl mx-auto text-center space-y-8">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-mosque leading-tight">
                    Find your <span className="relative inline-block">
                        <span className="relative z-10 font-medium">sanctuary</span>
                        <span className="absolute bottom-2 left-0 w-full h-3 bg-mosque/20 -rotate-1 z-0"></span>
                    </span>.
                </h1>
                <div className="relative group max-w-2xl mx-auto">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <span className="material-icons text-nordic-muted text-2xl group-focus-within:text-mosque transition-colors">search</span>
                    </div>
                    <input
                        className="block w-full pl-12 pr-32 py-4 rounded-xl border-none bg-white text-nordic-dark shadow-soft placeholder-nordic-muted/60 focus:ring-2 focus:ring-mosque focus:bg-white transition-all text-lg"
                        placeholder="Search by city, neighborhood, or address..."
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
                        Search
                    </button>
                </div>
                <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scroll py-2 px-4 -mx-4">
                    <button onClick={() => setQuickType('All')} className={currentType === 'All' ? activeClass : inactiveClass}>
                        All
                    </button>
                    <button onClick={() => setQuickType('House')} className={currentType === 'House' ? activeClass : inactiveClass}>
                        House
                    </button>
                    <button onClick={() => setQuickType('Apartment')} className={currentType === 'Apartment' ? activeClass : inactiveClass}>
                        Apartment
                    </button>
                    <button onClick={() => setQuickType('Villa')} className={currentType === 'Villa' ? activeClass : inactiveClass}>
                        Villa
                    </button>
                    <button onClick={() => setQuickType('Condo')} className={currentType === 'Condo' ? activeClass : inactiveClass}>
                        Condo
                    </button>
                    <div className="w-px h-6 bg-nordic-dark/10 mx-2"></div>
                    <button onClick={() => setIsFilterOpen(true)} className="whitespace-nowrap flex items-center gap-1 px-4 py-2 rounded-full text-nordic-dark font-medium text-sm hover:bg-black/5 transition-colors border border-transparent">
                        <span className="material-icons text-base">tune</span> Filters
                    </button>
                </div>
            </div>

            <FilterModal isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
        </section>
    );
}
