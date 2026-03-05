'use client';
import dynamic from 'next/dynamic';

const PropertyMap = dynamic(() => import('./PropertyMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-slate-100 flex items-center justify-center animate-pulse">Loading map...</div>
});

interface DynamicMapProps {
    lat: number;
    lng: number;
}

export function DynamicMap({ lat, lng }: DynamicMapProps) {
    return <PropertyMap lat={lat} lng={lng} />;
}
