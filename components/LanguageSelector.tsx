'use client';

import { useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';

const languages = [
    { code: 'en', label: 'EN', full: 'English' },
    { code: 'es', label: 'ES', full: 'Español' },
    { code: 'fr', label: 'FR', full: 'Français' },
];

export function LanguageSelector({ currentLocale = 'en' }: { currentLocale?: string }) {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLanguageChange = (code: string) => {
        document.cookie = `LOCALE=${code}; path=/; max-age=31536000; SameSite=Lax`;
        setIsOpen(false);
        router.refresh(); // Refresh the current page to apply the new translations
    };

    const currentLang = languages.find((lang) => lang.code === currentLocale) || languages[0];

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-1 text-nordic-dark hover:text-mosque transition-colors px-2 py-1 font-medium text-sm rounded-md hover:bg-mosque/5"
            >
                <span className="material-icons text-base">language</span>
                <span>{currentLang.label}</span>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50">
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => handleLanguageChange(lang.code)}
                            className={`w-full text-left px-4 py-2 text-sm transition-colors ${currentLocale === lang.code
                                    ? 'bg-mosque/10 text-mosque font-semibold'
                                    : 'text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            {lang.full}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
