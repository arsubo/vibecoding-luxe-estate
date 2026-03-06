'use client';

import { useState, useEffect, useCallback } from 'react';

interface PropertyGalleryProps {
    images: string[];
    title: string;
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
    const [mainImage, setMainImage] = useState<string | undefined>(images[0] || undefined);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

    const openModal = (index: number = 0) => {
        setCurrentPhotoIndex(index);
        setIsModalOpen(true);
        if (typeof document !== 'undefined') {
            document.body.style.overflow = 'hidden';
        }
    };

    const closeModal = useCallback(() => {
        setIsModalOpen(false);
        if (typeof document !== 'undefined') {
            document.body.style.overflow = '';
        }
    }, []);

    // Cleanup overflow on unmount
    useEffect(() => {
        return () => {
            if (typeof document !== 'undefined') {
                document.body.style.overflow = '';
            }
        };
    }, []);

    const nextPhoto = useCallback(() => {
        setCurrentPhotoIndex((prev) => (prev + 1) % images.length);
    }, [images.length]);

    const prevPhoto = useCallback(() => {
        setCurrentPhotoIndex((prev) => (prev - 1 + images.length) % images.length);
    }, [images.length]);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (!isModalOpen) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') prevPhoto();
        if (e.key === 'ArrowRight') nextPhoto();
    }, [isModalOpen, closeModal, prevPhoto, nextPhoto]);

    useEffect(() => {
        if (isModalOpen) {
            window.addEventListener('keydown', handleKeyDown);
            return () => window.removeEventListener('keydown', handleKeyDown);
        }
    }, [isModalOpen, handleKeyDown]);

    return (
        <div className="space-y-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-sm group">
                <img
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={mainImage}
                />
                <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-mosque text-white text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">Premium</span>
                    <span className="bg-white/90 backdrop-blur text-nordic text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">New</span>
                </div>
                <button
                    onClick={() => {
                        const index = images.findIndex(img => img === mainImage);
                        openModal(index !== -1 ? index : 0);
                    }}
                    className="absolute bottom-4 right-4 bg-white/90 hover:bg-white cursor-pointer text-nordic px-4 py-2 rounded-lg text-sm font-medium shadow-lg backdrop-blur transition-all flex items-center gap-2"
                >
                    <span className="material-icons text-sm">grid_view</span>
                    View All Photos
                </button>
            </div>

            {images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 snap-x">
                    {images.map((img, index) => (
                        <div
                            key={index}
                            onClick={() => setMainImage(img)}
                            className={`flex-none w-48 aspect-[4/3] rounded-lg overflow-hidden cursor-pointer snap-start transition-opacity ${mainImage === img
                                ? 'ring-2 ring-mosque ring-offset-2 ring-offset-clear-day'
                                : 'opacity-70 hover:opacity-100'
                                }`}
                        >
                            <img alt={`${title} - view ${index + 1}`} className="w-full h-full object-cover" src={img} />
                        </div>
                    ))}
                </div>
            )}

            {/* Fullscreen Carousel Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md">
                    {/* Top Bar */}
                    <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-50">
                        <div className="text-white/80 font-medium tracking-wider text-sm bg-black/40 px-4 py-2 rounded-full backdrop-blur-md">
                            {currentPhotoIndex + 1} / {images.length}
                        </div>
                        <button
                            onClick={closeModal}
                            className="text-white/70 hover:text-white transition-colors p-2 bg-black/40 rounded-full hover:bg-black/60 backdrop-blur-md flex items-center justify-center cursor-pointer"
                            aria-label="Close modal"
                        >
                            <span className="material-icons">close</span>
                        </button>
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
                        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-all p-2 z-50 group hover:scale-110 cursor-pointer"
                        aria-label="Previous photo"
                    >
                        <div className="bg-black/50 p-2 md:p-3 rounded-full group-hover:bg-black/80 transition-colors flex items-center justify-center backdrop-blur-md">
                            <span className="material-icons text-3xl">chevron_left</span>
                        </div>
                    </button>

                    <button
                        onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
                        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-all p-2 z-50 group hover:scale-110 cursor-pointer"
                        aria-label="Next photo"
                    >
                        <div className="bg-black/50 p-2 md:p-3 rounded-full group-hover:bg-black/80 transition-colors flex items-center justify-center backdrop-blur-md">
                            <span className="material-icons text-3xl">chevron_right</span>
                        </div>
                    </button>

                    {/* Main image container */}
                    <div className="w-full h-[100vh] py-24 px-12 md:px-24 flex items-center justify-center" onClick={closeModal}>
                        <img
                            src={images[currentPhotoIndex]}
                            alt={`${title} - Photo ${currentPhotoIndex + 1}`}
                            className="max-w-full max-h-full object-contain shadow-2xl rounded-sm transition-opacity duration-300"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </div>

                    {/* Thumbnail strip */}
                    <div className="absolute bottom-6 left-0 right-0 px-4">
                        <div className="flex justify-center gap-2 md:gap-3 overflow-x-auto pb-4 scrollbar-hide py-2">
                            {images.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={(e) => { e.stopPropagation(); setCurrentPhotoIndex(index); }}
                                    className={`flex-none w-20 md:w-24 aspect-[4/3] rounded-lg overflow-hidden transition-all duration-300 cursor-pointer ${currentPhotoIndex === index
                                            ? 'ring-2 ring-white ring-offset-2 ring-offset-black opacity-100 scale-105'
                                            : 'opacity-40 hover:opacity-100'
                                        }`}
                                >
                                    <img
                                        src={img}
                                        alt={`Thumbnail ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
