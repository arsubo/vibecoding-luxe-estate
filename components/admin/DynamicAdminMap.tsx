'use client';

import dynamic from 'next/dynamic';

const PropertyMap = dynamic(() => import('./AdminPropertyMap'), {
    ssr: false,
    loading: () => <div className="w-full h-[300px] bg-slate-100 flex items-center justify-center animate-pulse rounded-lg border border-gray-200">Loading map...</div>
});

interface DynamicAdminMapProps {
    lat: number;
    lng: number;
    onChange: (lat: number, lng: number) => void;
}

export function DynamicAdminMap({ lat, lng, onChange }: DynamicAdminMapProps) {
    return <PropertyMap lat={lat} lng={lng} onChange={onChange} />;
}
