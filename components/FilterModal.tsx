'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface FilterModalProps {
    isOpen: boolean;
    onClose: () => void;
    filtersDict: Record<string, string>;
    propertyTypes: Record<string, string>;
    amenitiesDict: Record<string, string>;
    targetPath?: string;
}

export function FilterModal({ isOpen, onClose, filtersDict, propertyTypes, amenitiesDict, targetPath = '/' }: FilterModalProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    // prevent body from scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            // Sync state with url when opening
            setLocation(searchParams.get('query') || '');
            setMinPrice(searchParams.get('minPrice') || '');
            setMaxPrice(searchParams.get('maxPrice') || '');
            setPropertyType(searchParams.get('type') || 'Any Type');
            setBeds(Number(searchParams.get('beds')) || 0);
            setBaths(Number(searchParams.get('baths')) || 0);
            setAmenities(searchParams.get('amenities')?.split(',').filter(Boolean) || []);
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, searchParams]);

    const [location, setLocation] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [propertyType, setPropertyType] = useState('Any Type'); // We'll keep the state value the same, just change label
    const [beds, setBeds] = useState(0);
    const [baths, setBaths] = useState(0);
    const [amenities, setAmenities] = useState<string[]>([]);

    const toggleAmenity = (amenity: string) => {
        setAmenities(prev =>
            prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
        );
    };

    const handleApply = () => {
        const params = new URLSearchParams(searchParams.toString());
        if (location) params.set('query', location); else params.delete('query');
        if (minPrice) params.set('minPrice', minPrice); else params.delete('minPrice');
        if (maxPrice) params.set('maxPrice', maxPrice); else params.delete('maxPrice');
        if (propertyType && propertyType !== 'Any Type') params.set('type', propertyType); else params.delete('type');
        if (beds > 0) params.set('beds', beds.toString()); else params.delete('beds');
        if (baths > 0) params.set('baths', baths.toString()); else params.delete('baths');
        if (amenities.length > 0) params.set('amenities', amenities.join(',')); else params.delete('amenities');

        params.delete('page'); // Reset pagination on new filter

        router.push(`${targetPath}?${params.toString()}`);
        onClose();
    };

    const handleClear = () => {
        setLocation('');
        setMinPrice('');
        setMaxPrice('');
        setPropertyType('Any Type');
        setBeds(0);
        setBaths(0);
        setAmenities([]);
        router.push(targetPath);
        onClose();
    };

    if (!isOpen) return null;

    const availableAmenities = [
        { id: 'Swimming Pool', label: amenitiesDict.swimmingPool, icon: 'pool' },
        { id: 'Gym', label: amenitiesDict.gym, icon: 'fitness_center' },
        { id: 'Parking', label: amenitiesDict.parking, icon: 'local_parking' },
        { id: 'Air Conditioning', label: amenitiesDict.airConditioning, icon: 'ac_unit' },
        { id: 'High-speed Wifi', label: amenitiesDict.highSpeedWifi, icon: 'wifi' },
        { id: 'Patio / Terrace', label: amenitiesDict.patioTerrace, icon: 'deck' },
    ];

    // Helper for formatting prices
    const formatPrice = (val: string) => {
        if (!val) return '';
        const number = parseInt(val.replace(/,/g, ''), 10);
        if (isNaN(number)) return val;
        return number.toLocaleString();
    };

    const SLIDER_MAX = 10000000;

    const getNumericPrice = (p: string, defaultVal: number) => {
        if (!p) return defaultVal;
        const num = parseInt(p.replace(/,/g, ''), 10);
        return isNaN(num) ? defaultVal : num;
    };

    const currentMin = getNumericPrice(minPrice, 0);
    const currentMax = maxPrice === '' ? SLIDER_MAX : Math.max(currentMin, getNumericPrice(maxPrice, SLIDER_MAX));

    const handleMinSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseInt(e.target.value, 10);
        const maxLimit = maxPrice === '' ? SLIDER_MAX : parseInt(maxPrice.replace(/,/g, ''), 10);
        if (val <= maxLimit) {
            setMinPrice(val === 0 ? '' : val.toString());
        } else {
            setMinPrice(maxLimit.toString());
        }
    };

    const handleMaxSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseInt(e.target.value, 10);
        const minLimit = minPrice === '' ? 0 : parseInt(minPrice.replace(/,/g, ''), 10);
        if (val >= minLimit) {
            setMaxPrice(val >= SLIDER_MAX ? '' : val.toString());
        } else {
            setMaxPrice(minLimit.toString());
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
            <main className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <header className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-30">
                    <h1 className="text-2xl font-semibold tracking-tight text-gray-900">{filtersDict.title}</h1>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500">
                        <span className="material-icons">close</span>
                    </button>
                </header>

                <div className="flex-1 overflow-y-auto no-scrollbar p-8 space-y-10">
                    <section>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">{filtersDict.location}</label>
                        <div className="relative group">
                            <span className="material-icons absolute left-4 top-3.5 text-gray-400 group-focus-within:text-mosque transition-colors">location_on</span>
                            <input
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-0 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-mosque focus:bg-white transition-all shadow-sm"
                                placeholder={filtersDict.locationPlaceholder}
                                type="text"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                            />
                        </div>
                    </section>

                    <section>
                        <div className="flex justify-between items-end mb-4">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">{filtersDict.priceRange}</label>
                            <span className="text-sm font-medium text-mosque">{filtersDict.selectRange}</span>
                        </div>

                        {/* Functional Slider Visual */}
                        <div className="relative h-12 flex items-center mb-6 px-2">
                            {/* Track Background */}
                            <div className="absolute left-2 right-2 h-1 bg-gray-200 rounded-full"></div>
                            {/* Active Track */}
                            <div
                                className="absolute h-1 bg-mosque rounded-full"
                                style={{
                                    left: `calc(0.5rem + ${(currentMin / SLIDER_MAX) * 100}% - ${(currentMin / SLIDER_MAX)}rem)`,
                                    right: `calc(0.5rem + ${(1 - currentMax / SLIDER_MAX) * 100}% - ${(1 - currentMax / SLIDER_MAX)}rem)`
                                }}
                            ></div>

                            <input
                                type="range"
                                min={0}
                                max={SLIDER_MAX}
                                step={50000}
                                value={currentMin}
                                onChange={handleMinSliderChange}
                                className="absolute w-full appearance-none bg-transparent pointer-events-none z-20 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-mosque [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:hover:scale-110 [&::-webkit-slider-thumb]:transition-transform"
                            />
                            <input
                                type="range"
                                min={0}
                                max={SLIDER_MAX}
                                step={50000}
                                value={currentMax}
                                onChange={handleMaxSliderChange}
                                className="absolute w-full appearance-none bg-transparent pointer-events-none z-20 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-mosque [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:hover:scale-110 [&::-webkit-slider-thumb]:transition-transform"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-3 rounded-lg border border-transparent focus-within:border-mosque/30 transition-colors">
                                <label className="block text-[10px] text-gray-500 uppercase font-medium mb-1">{filtersDict.minPrice}</label>
                                <div className="flex items-center">
                                    <span className="text-gray-400 mr-1">$</span>
                                    <input
                                        className="w-full bg-transparent border-0 p-0 text-gray-900 font-medium focus:ring-0 text-sm"
                                        type="text"
                                        placeholder="0"
                                        value={formatPrice(minPrice)}
                                        onChange={(e) => setMinPrice(e.target.value.replace(/,/g, ''))}
                                    />
                                </div>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg border border-transparent focus-within:border-mosque/30 transition-colors">
                                <label className="block text-[10px] text-gray-500 uppercase font-medium mb-1">{filtersDict.maxPrice}</label>
                                <div className="flex items-center">
                                    <span className="text-gray-400 mr-1">$</span>
                                    <input
                                        className="w-full bg-transparent border-0 p-0 text-gray-900 font-medium focus:ring-0 text-sm"
                                        type="text"
                                        placeholder={filtersDict.any}
                                        value={formatPrice(maxPrice)}
                                        onChange={(e) => setMaxPrice(e.target.value.replace(/,/g, ''))}
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">{filtersDict.propertyType}</label>
                            <div className="relative">
                                <select
                                    className="w-full bg-gray-50 border-0 rounded-lg py-3 pl-4 pr-10 text-gray-900 appearance-none focus:ring-2 focus:ring-mosque cursor-pointer"
                                    value={propertyType}
                                    onChange={(e) => setPropertyType(e.target.value)}
                                >
                                    <option value="Any Type">{propertyTypes.anyType}</option>
                                    <option value="House">{propertyTypes.house}</option>
                                    <option value="Apartment">{propertyTypes.apartment}</option>
                                    <option value="Condo">{propertyTypes.condo}</option>
                                    <option value="Townhouse">{propertyTypes.townhouse}</option>
                                    <option value="SALE">{propertyTypes.forSale}</option>
                                    <option value="RENT">{propertyTypes.forRent}</option>
                                </select>
                                <span className="material-icons absolute right-3 top-3 text-gray-400 pointer-events-none">expand_more</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-gray-900">{filtersDict.bedrooms}</span>
                                <div className="flex items-center space-x-3 bg-gray-50 rounded-full p-1">
                                    <button
                                        onClick={() => setBeds(Math.max(0, beds - 1))}
                                        className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-mosque disabled:opacity-50 transition-colors"
                                    >
                                        <span className="material-icons text-base">remove</span>
                                    </button>
                                    <span className="text-sm font-semibold w-6 text-center">{beds > 0 ? `${beds}+` : filtersDict.any}</span>
                                    <button
                                        onClick={() => setBeds(beds + 1)}
                                        className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-mosque hover:bg-mosque hover:text-white transition-colors"
                                    >
                                        <span className="material-icons text-base">add</span>
                                    </button>
                                </div>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-gray-900">{filtersDict.bathrooms}</span>
                                <div className="flex items-center space-x-3 bg-gray-50 rounded-full p-1">
                                    <button
                                        onClick={() => setBaths(Math.max(0, baths - 1))}
                                        className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-mosque transition-colors"
                                    >
                                        <span className="material-icons text-base">remove</span>
                                    </button>
                                    <span className="text-sm font-semibold w-6 text-center">{baths > 0 ? `${baths}+` : filtersDict.any}</span>
                                    <button
                                        onClick={() => setBaths(baths + 1)}
                                        className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-mosque hover:bg-mosque hover:text-white transition-colors"
                                    >
                                        <span className="material-icons text-base">add</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">{filtersDict.amenities}</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {availableAmenities.map(amenity => {
                                const isActive = amenities.includes(amenity.id);
                                return (
                                    <label key={amenity.id} className="cursor-pointer group relative">
                                        <input
                                            type="checkbox"
                                            className="peer sr-only"
                                            checked={isActive}
                                            onChange={() => toggleAmenity(amenity.id)}
                                        />
                                        <div className={`h-full px-4 py-3 rounded-lg border text-sm flex items-center justify-center gap-2 transition-all ${isActive
                                            ? 'border-mosque bg-mosque/5 text-mosque font-medium'
                                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                                            }`}>
                                            <span className={`material-icons text-lg ${isActive ? '' : 'text-gray-400 group-hover:text-gray-500'}`}>
                                                {amenity.icon}
                                            </span>
                                            {amenity.label}
                                        </div>
                                        {isActive && (
                                            <div className="absolute top-2 right-2 w-2 h-2 bg-mosque rounded-full"></div>
                                        )}
                                    </label>
                                );
                            })}
                        </div>
                    </section>
                </div>

                <footer className="bg-white border-t border-gray-100 px-8 py-6 sticky bottom-0 z-30 flex items-center justify-between">
                    <button onClick={handleClear} className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors underline decoration-gray-300 underline-offset-4">
                        {filtersDict.clearAll}
                    </button>
                    <button onClick={handleApply} className="bg-mosque hover:bg-mosque/90 text-white px-8 py-3 rounded-lg font-medium shadow-lg shadow-mosque/30 transition-all hover:shadow-mosque/40 flex items-center gap-2 transform active:scale-95">
                        {filtersDict.applyFilters}
                        <span className="material-icons text-sm">arrow_forward</span>
                    </button>
                </footer>
            </main >
        </div >
    );
}
