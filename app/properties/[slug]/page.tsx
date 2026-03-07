import { getPropertyBySlug } from '@/lib/properties';
import { notFound } from 'next/navigation';
import { DynamicMap } from '@/components/DynamicMap';
import { PropertyGallery } from '@/components/PropertyGallery';
import { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { getDictionary } from '@/lib/dictionaries';

interface PropertyPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
    const { slug } = await params;
    const property = await getPropertyBySlug(slug);

    if (!property) return { title: 'Property Not Found' };

    return {
        title: `${property.title} | Luxe Estate`,
        description: `View details for ${property.title} located at ${property.location}. Price: ${property.priceFormatted}.`,
        openGraph: {
            title: property.title,
            description: `Beautiful ${property.beds} bed, ${property.baths} bath property in ${property.location}.`,
            images: property.images && property.images.length > 0 ? [property.images[0]] : [],
        }
    };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
    const { slug } = await params;
    const property = await getPropertyBySlug(slug);

    if (!property) {
        notFound();
    }

    const cookieStore = await cookies();
    const locale = cookieStore.get('LOCALE')?.value || 'en';
    const dict = await getDictionary(locale);
    const pDict = dict.propertyPage;

    const images = property.images && property.images.length > 0 ? property.images : [];

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Back to Home Button / Logo */}
            <div className="mb-6">
                <Link href="/" className="inline-flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-mosque/10 flex items-center justify-center transition-colors">
                        <span className="material-icons text-nordic group-hover:text-mosque transition-colors">arrow_back</span>
                    </div>
                    <span className="text-2xl font-display font-bold tracking-tight text-nordic group-hover:text-mosque transition-colors">LUXE</span>
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
                {/* Left Column: Gallery */}
                <div className="lg:col-span-8 space-y-4">
                    <PropertyGallery images={images} title={property.title} />
                </div>

                {/* Right Column: Pricing, Location, Agent */}
                <div className="lg:col-span-4 relative">
                    <div className="sticky top-28 space-y-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-mosque/5">
                            <div className="mb-4">
                                <h1 className="text-4xl font-display font-light text-nordic mb-2">{property.priceFormatted}</h1>
                                <p className="text-nordic/60 font-medium flex items-center gap-1">
                                    <span className="material-icons text-mosque text-sm">location_on</span>
                                    {property.location}
                                </p>
                            </div>

                            <div className="h-px bg-slate-100 my-6"></div>

                            <div className="flex items-center gap-4 mb-6">
                                <img alt={property.agentName || "Agent"} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" src={property.agentPhoto || "https://lh3.googleusercontent.com/aida-public/AB6AXuD4TxUmdQRb2VMjuaNxLEwLorv_dgHzoET2_wL5toSvew6nhtziaR3DX-U69DBN7J74yO6oKokpw8tqEFutJf13MeXghCy7FwZuAxnoJel6FYcKeCRUVinpZtrNnkZvXd-MY5_2MAtRD7JP5BieHixfCaeAPW04jm-y-nvF3HIrwcZ_HRDk_MrNP5WiPV3u9zNrEgM-SQoWGh4xLVSV444aZAbVl03mjjsW5WBpIeodCyqJxprTDp6Q157D06VxcdUSCf-l9UKQT-w"} />
                                <div>
                                    <h3 className="font-semibold text-nordic">{property.agentName || "Sarah Jenkins"}</h3>
                                    <div className="flex items-center gap-1 text-xs text-mosque font-medium">
                                        <span className="material-icons text-[14px]">star</span>
                                        <span>{pDict.topRatedAgent}</span>
                                    </div>
                                </div>
                                <div className="ml-auto flex gap-2">
                                    <button className="p-2 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors">
                                        <span className="material-icons text-sm">chat</span>
                                    </button>
                                    <button className="p-2 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors">
                                        <span className="material-icons text-sm">call</span>
                                    </button>
                                </div>
                            </div>


                            <div className="space-y-3">
                                <button className="w-full bg-mosque hover:bg-primary-hover text-white py-4 px-6 rounded-lg font-medium transition-all shadow-lg shadow-mosque/20 flex items-center justify-center gap-2 group">
                                    <span className="material-icons text-xl group-hover:scale-110 transition-transform">calendar_today</span>
                                    {pDict.scheduleVisit}
                                </button>
                                <button className="w-full bg-transparent border border-nordic/10 hover:border-mosque text-nordic/80 hover:text-mosque py-4 px-6 rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                                    <span className="material-icons text-xl">mail_outline</span>
                                    {pDict.contactAgent}
                                </button>
                            </div>
                        </div>

                        {/* Map Container */}
                        <div className="bg-white p-2 rounded-xl shadow-sm border border-mosque/5">
                            <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-100">
                                <DynamicMap lat={property.lat ?? 37.4419} lng={property.lng ?? -122.1430} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Features & Amenities */}
                <div className="lg:col-span-8 lg:row-start-2 lg:-mt-8 space-y-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
                        <h2 className="text-lg font-semibold mb-6 text-nordic">{pDict.features}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">square_foot</span>
                                <span className="text-xl font-bold text-nordic">{property.area}</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">{pDict.sqm}</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">bed</span>
                                <span className="text-xl font-bold text-nordic">{property.beds}</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">{pDict.bedrooms}</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">shower</span>
                                <span className="text-xl font-bold text-nordic">{property.baths}</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">{pDict.bathrooms}</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">directions_car</span>
                                <span className="text-xl font-bold text-nordic">{property.garage ?? 2}</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">{pDict.garage}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
                        <h2 className="text-lg font-semibold mb-4 text-nordic">{pDict.about}</h2>
                        <div className="prose prose-slate max-w-none text-nordic/70 leading-relaxed">
                            <p className="mb-4">
                                {property.description || `Experience modern luxury in this architecturally stunning home located in the heart of ${property.location.split(',')[0]}. Designed with an emphasis on indoor-outdoor living, the residence features floor-to-ceiling glass walls that flood the interiors with natural light.`}
                            </p>
                        </div>
                        <button className="mt-4 text-mosque font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                            {pDict.readMore}
                            <span className="material-icons text-sm">arrow_forward</span>
                        </button>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
                        <h2 className="text-lg font-semibold mb-6 text-nordic">{pDict.amenities}</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                            {(property.amenities && property.amenities.length > 0 ? property.amenities : [
                                'Smart Home System', 'Swimming Pool', 'Central Heating & Cooling',
                                'Electric Vehicle Charging', 'Private Gym', 'Wine Cellar'
                            ]).map((amenity, idx) => {
                                const keyMap: Record<string, keyof typeof dict.amenities> = {
                                    'Smart Home System': 'smartHomeSystem',
                                    'Swimming Pool': 'swimmingPool',
                                    'Central Heating & Cooling': 'centralHeatingCooling',
                                    'Electric Vehicle Charging': 'electricVehicleCharging',
                                    'Private Gym': 'privateGym',
                                    'Wine Cellar': 'wineCellar',
                                    'Gym': 'gym',
                                    'Parking': 'parking',
                                    'Air Conditioning': 'airConditioning',
                                    'High-speed Wifi': 'highSpeedWifi',
                                    'Patio / Terrace': 'patioTerrace'
                                };
                                const translatedAmenity = dict.amenities[keyMap[amenity]] || amenity;

                                return (
                                    <div key={idx} className="flex items-center gap-3 text-nordic/70">
                                        <span className="material-icons text-mosque/60 text-sm">check_circle</span>
                                        <span>{translatedAmenity}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="bg-mosque/5 p-6 rounded-xl border border-mosque/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-white rounded-full text-mosque shadow-sm">
                                <span className="material-icons">calculate</span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-nordic">{pDict.estimatedPayment}</h3>
                                <p className="text-sm text-nordic/60">{pDict.startingFrom} <strong className="text-mosque">{'$' + Math.floor(property.price * 0.005).toLocaleString()}{dict.propertyCard.mo}</strong> {pDict.withDown}</p>
                            </div>
                        </div>
                        <button className="whitespace-nowrap px-4 py-2 bg-white border border-nordic/10 rounded-lg text-sm font-semibold hover:border-mosque transition-colors text-nordic">
                            {pDict.calculateMortgage}
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}
