'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Property } from '@/lib/mock-data';
import { createClient } from '@/utils/supabase/client';
import { createProperty, updateProperty } from '@/app/admin/properties/actions';

import { DynamicAdminMap } from './DynamicAdminMap';

interface PropertyFormProps {
    property?: Property;
    mode: 'create' | 'edit';
    dict: any; // Using any for simplicity, but could be typed
}

export default function PropertyForm({ property, mode, dict }: PropertyFormProps) {
    const router = useRouter();
    const supabase = createClient();
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState<string[]>(property?.images || []);
    const [uploading, setUploading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' | null }>({ message: '', type: null });
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Form state
    const [formData, setFormData] = useState({
        title: property?.title || '',
        price: property?.price || '',
        status: property?.type || 'SALE',
        category: property?.category || 'House',
        description: property?.description || '',
        location: property?.location || '',
        area: property?.area || '',
        yearBuilt: property?.yearBuilt || '',
        beds: property?.beds || 3,
        baths: property?.baths || 2,
        garage: property?.garage || 1,
        lat: property?.lat || 37.4419,
        lng: property?.lng || -122.1430,
        amenities: property?.amenities || [],
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [id]: value }));
    };

    const handleCounter = (field: 'beds' | 'baths' | 'garage', delta: number) => {
        setFormData((prev: any) => ({
            ...prev,
            [field]: Math.max(0, (Number(prev[field]) || 0) + delta)
        }));
    };

    const handleAmenityToggle = (amenity: string) => {
        setFormData((prev: any) => ({
            ...prev,
            amenities: prev.amenities.includes(amenity)
                ? prev.amenities.filter((a: string) => a !== amenity)
                : [...prev.amenities, amenity]
        }));
    };

    const processFiles = async (files: FileList | File[]) => {
        if (!files || files.length === 0) return;

        setUploading(true);
        const newImages = [...images];

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('property-images')
                .upload(filePath, file);

            if (uploadError) {
                console.error('Error uploading image:', uploadError);
                continue;
            }

            const { data: { publicUrl } } = supabase.storage
                .from('property-images')
                .getPublicUrl(filePath);

            newImages.push(publicUrl);
        }

        setImages(newImages);
        setUploading(false);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            processFiles(e.target.files);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            processFiles(e.dataTransfer.files);
        }
    };

    const removeImage = (index: number) => {
        setImages((prev: string[]) => prev.filter((_, i: number) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const priceValue = Number(formData.price);
        const isRent = formData.status.toUpperCase() === 'RENT';
        const formattedPrice = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0,
        }).format(priceValue) + (isRent ? '/mo' : '');

        const propertyData = {
            title: formData.title,
            location: formData.location,
            price: priceValue,
            price_formatted: formattedPrice,
            type: formData.status.toUpperCase(),
            category: formData.category,
            description: formData.description,
            area: Number(formData.area),
            beds: Number(formData.beds),
            baths: Number(formData.baths),
            garage: Number(formData.garage),
            year_built: Number(formData.yearBuilt),
            images: images,
            amenities: formData.amenities,
            lat: Number(formData.lat),
            lng: Number(formData.lng),
            slug: formData.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
        };

        try {
            let result;
            if (mode === 'create') {
                result = await createProperty(propertyData);
                if (result.success) {
                    setToast({ message: dict.form.successCreate, type: 'success' });
                }
            } else {
                result = await updateProperty(property?.id!, propertyData);
                if (result.success) {
                    setToast({ message: dict.form.successUpdate, type: 'success' });
                }
            }

            if (result.success) {
                setTimeout(() => {
                    router.push('/admin/properties');
                    router.refresh();
                }, 3000);
            } else {
                throw new Error(result.error);
            }
        } catch (error: any) {
            console.error('Error saving property:', error);
            setToast({ message: dict.form.error.replace('{message}', error.message), type: 'error' });
            setTimeout(() => setToast({ message: '', type: null }), 5000);
        } finally {
            setLoading(false);
        }
    };

    const handleLocationChange = (lat: number, lng: number) => {
        setFormData((prev: any) => ({ ...prev, lat, lng }));
    };

    return (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            <div className="xl:col-span-8 space-y-8">
                {/* Basic Information */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-8 py-6 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 to-transparent">
                        <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                            <span className="material-icons text-lg">info</span>
                        </div>
                        <h2 className="text-xl font-bold text-nordic">{dict.form.basicInfoLabel}</h2>
                    </div>
                    <div className="p-8 space-y-6">
                        <div className="group">
                            <label className="block text-sm font-medium text-nordic mb-1.5" htmlFor="title">{dict.form.titleLabel} <span className="text-red-500">*</span></label>
                            <input
                                className="w-full text-base px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all"
                                id="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                placeholder={dict.form.placeholderTitle}
                                type="text"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-nordic mb-1.5" htmlFor="price">{dict.form.priceLabel} <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                                    <input
                                        className="w-full pl-7 pr-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base font-medium"
                                        id="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        placeholder={dict.form.placeholderPrice}
                                        type="number"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-nordic mb-1.5" htmlFor="status">{dict.form.statusLabel}</label>
                                <select
                                    className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base cursor-pointer"
                                    id="status"
                                    value={formData.status}
                                    onChange={handleInputChange}
                                >
                                    <option value="SALE">{dict.form.statusSale}</option>
                                    <option value="RENT">{dict.form.statusRent}</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-nordic mb-1.5" htmlFor="category">{dict.form.typeLabel}</label>
                                <select
                                    className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base cursor-pointer"
                                    id="category"
                                    value={formData.category}
                                    onChange={handleInputChange}
                                >
                                    <option value="Apartment">{dict.form.typeApartment}</option>
                                    <option value="House">{dict.form.typeHouse}</option>
                                    <option value="Villa">{dict.form.typeVilla}</option>
                                    <option value="Commercial">{dict.form.typeCommercial}</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-8 py-6 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 to-transparent">
                        <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                            <span className="material-icons text-lg">description</span>
                        </div>
                        <h2 className="text-xl font-bold text-nordic">{dict.form.descriptionLabel}</h2>
                    </div>
                    <div className="p-8">
                        <textarea
                            className="w-full px-4 py-3 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-base leading-relaxed resize-y min-h-[200px]"
                            id="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            placeholder={dict.form.descriptionLabel + "..."}
                        ></textarea>
                    </div>
                </div>

                {/* Gallery */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-8 py-6 border-b border-hint-green/30 flex justify-between items-center bg-gradient-to-r from-hint-green/10 to-transparent">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                                <span className="material-icons text-lg">image</span>
                            </div>
                            <h2 className="text-xl font-bold text-nordic">{dict.form.galleryLabel}</h2>
                        </div>
                        <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">JPG, PNG, WEBP</span>
                    </div>
                    <div className="p-8">
                        <div
                            className={`relative border-2 border-dashed rounded-xl p-10 text-center transition-all cursor-pointer group ${isDragging
                                ? 'bg-hint-green/20 border-mosque shadow-inner scale-[0.99]'
                                : 'border-gray-300 bg-gray-50/50 hover:bg-hint-green/10 hover:border-mosque/40'
                                }`}
                            onClick={() => fileInputRef.current?.click()}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >
                            <input
                                className="hidden"
                                multiple
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                ref={fileInputRef}
                            />
                            <div className="flex flex-col items-center justify-center space-y-3">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-sm transition-all duration-300 ${isDragging ? 'bg-mosque text-white scale-110' : 'bg-white text-mosque group-hover:scale-110'
                                    }`}>
                                    <span className="material-icons text-2xl font-bold">
                                        {uploading ? 'sync' : isDragging ? 'add_photo_alternate' : 'cloud_upload'}
                                    </span>
                                </div>
                                <div className="space-y-1">
                                    <p className={`text-base font-semibold transition-colors ${isDragging ? 'text-mosque' : 'text-nordic'}`}>
                                        {isDragging ? dict.form.dropHere : dict.form.dragDrop}
                                    </p>
                                    <p className="text-xs text-gray-400">Max file size 5MB per image</p>
                                </div>
                            </div>
                        </div>

                        {images.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                                {images.map((url: string, index: number) => (
                                    <div key={index} className="aspect-square rounded-lg overflow-hidden relative group shadow-sm">
                                        <img alt={`Property ${index + 1}`} className="w-full h-full object-cover" src={url} />
                                        <div className="absolute inset-0 bg-nordic/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                                            <button
                                                onClick={(e) => { e.preventDefault(); removeImage(index); }}
                                                className="w-8 h-8 rounded-full bg-white text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors"
                                                type="button"
                                            >
                                                <span className="material-icons text-sm">delete</span>
                                            </button>
                                        </div>
                                        {index === 0 && (
                                            <span className="absolute top-2 left-2 bg-mosque text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm uppercase tracking-wider">{dict.form.mainImage}</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="xl:col-span-4 space-y-8">
                {/* Location */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 to-transparent">
                        <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                            <span className="material-icons text-lg">place</span>
                        </div>
                        <h2 className="text-lg font-bold text-nordic">{dict.form.location}</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-nordic mb-1.5" htmlFor="location">{dict.table.details}</label>
                            <input
                                className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-sm"
                                id="location"
                                value={formData.location}
                                onChange={handleInputChange}
                                placeholder={dict.form.placeholderLocation}
                                type="text"
                                required
                            />
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between gap-3">
                                <h3 className="text-sm font-bold text-nordic uppercase tracking-wider text-xs text-gray-500">{dict.form.location}</h3>
                                <span className="text-[10px] text-gray-400 italic">{dict.form.mapHint}</span>
                            </div>

                            <DynamicAdminMap lat={Number(formData.lat)} lng={Number(formData.lng)} onChange={handleLocationChange} />

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs text-gray-500 font-medium mb-1 block" htmlFor="lat">{dict.form.latitude}</label>
                                    <input
                                        className="w-full text-left px-3 py-2 rounded border-gray-200 bg-gray-50 text-nordic focus:bg-white focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-sm"
                                        id="lat"
                                        value={formData.lat}
                                        onChange={handleInputChange}
                                        type="number"
                                        step="any"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-gray-500 font-medium mb-1 block" htmlFor="lng">{dict.form.longitude}</label>
                                    <input
                                        className="w-full text-left px-3 py-2 rounded border-gray-200 bg-gray-50 text-nordic focus:bg-white focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-sm"
                                        id="lng"
                                        value={formData.lng}
                                        onChange={handleInputChange}
                                        type="number"
                                        step="any"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Details */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
                    <div className="px-6 py-4 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 to-transparent">
                        <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                            <span className="material-icons text-lg">straighten</span>
                        </div>
                        <h2 className="text-lg font-bold text-nordic">{dict.form.detailsLabel}</h2>
                    </div>
                    <div className="p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="group">
                                <label className="text-xs text-gray-500 font-medium mb-1 block" htmlFor="area">{dict.form.areaLabel}</label>
                                <input
                                    className="w-full text-left px-3 py-2 rounded border-gray-200 bg-gray-50 text-nordic focus:bg-white focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-sm"
                                    id="area"
                                    value={formData.area}
                                    onChange={handleInputChange}
                                    placeholder="0"
                                    type="number"
                                />
                            </div>
                            <div className="group">
                                <label className="text-xs text-gray-500 font-medium mb-1 block" htmlFor="yearBuilt">{dict.form.yearLabel}</label>
                                <input
                                    className="w-full text-left px-3 py-2 rounded border-gray-200 bg-gray-50 text-nordic focus:bg-white focus:ring-1 focus:ring-mosque focus:border-mosque transition-all text-sm"
                                    id="yearBuilt"
                                    value={formData.yearBuilt}
                                    onChange={handleInputChange}
                                    placeholder={dict.form.placeholderYear}
                                    type="number"
                                />
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        <div className="space-y-4">
                            {[
                                { id: 'beds', label: dict.form.bedsLabel, icon: 'bed' },
                                { id: 'baths', label: dict.form.bathsLabel, icon: 'shower' },
                                { id: 'garage', label: dict.form.garageLabel, icon: 'directions_car' }
                            ].map(item => (
                                <div key={item.id} className="flex items-center justify-between">
                                    <label className="text-sm font-medium text-nordic flex items-center gap-2">
                                        <span className="material-icons text-gray-400 text-sm">{item.icon}</span> {item.label}
                                    </label>
                                    <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white shadow-sm">
                                        <button
                                            type="button"
                                            onClick={() => handleCounter(item.id as any, -1)}
                                            className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-r border-gray-100"
                                        >-</button>
                                        <span className="w-10 text-center text-nordic text-sm font-medium">{(formData as any)[item.id]}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleCounter(item.id as any, 1)}
                                            className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-l border-gray-100"
                                        >+</button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <hr className="border-gray-100" />

                        <div>
                            <h3 className="text-sm font-bold text-nordic mb-3 uppercase tracking-wider text-xs text-gray-500">{dict.form.amenitiesLabel}</h3>
                            <div className="space-y-2">
                                {[
                                    { id: 'Swimming Pool', label: dict.form.amenityPool },
                                    { id: 'Garden', label: dict.form.amenityGarden },
                                    { id: 'Air Conditioning', label: dict.form.amenityAC },
                                    { id: 'Smart Home', label: dict.form.amenitySmart }
                                ].map(amenity => (
                                    <label key={amenity.id} className="flex items-center gap-2.5 cursor-pointer group">
                                        <input
                                            className="w-4 h-4 text-mosque border-gray-300 rounded focus:ring-mosque"
                                            type="checkbox"
                                            checked={formData.amenities.includes(amenity.id)}
                                            onChange={() => handleAmenityToggle(amenity.id)}
                                        />
                                        <span className="text-sm text-gray-700 group-hover:text-nordic transition-colors">{amenity.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 rounded-lg bg-mosque hover:bg-nordic text-white font-medium shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
                        >
                            <span className="material-icons text-sm">{loading ? 'sync' : 'save'}</span>
                            {loading ? dict.form.savingButton : dict.form.saveButton}
                        </button>

                        <button
                            type="button"
                            onClick={() => router.push('/admin/properties')}
                            className="w-full py-3 rounded-lg border border-gray-300 bg-white text-nordic font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                        >
                            <span className="material-icons text-sm">close</span>
                            {dict.form.cancelButton}
                        </button>
                    </div>
                </div>
            </div>

            {/* Toast Notification */}
            {toast.type && (
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-bottom-5 duration-300">
                    <div className={`px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border ${toast.type === 'success'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-red-50 border-red-200 text-red-800'
                        }`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${toast.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'
                            }`}>
                            <span className="material-icons">{toast.type === 'success' ? 'check_circle' : 'error'}</span>
                        </div>
                        <div>
                            <p className="font-bold text-base">{toast.type === 'success' ? (mode === 'create' ? dict.form.successCreate : dict.form.successUpdate) : (dict.form.errorHeader || 'Error')}</p>
                            <p className="text-sm opacity-90">{toast.message}</p>
                        </div>
                        {toast.type === 'success' && (
                            <div className="ml-4 w-6 h-6 border-2 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
                        )}
                    </div>
                </div>
            )}
        </form>
    );
}
