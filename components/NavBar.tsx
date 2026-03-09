'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';

const supabase = createClient();
import { LanguageSelector } from './LanguageSelector';
interface NavBarProps {
    dict: {
        buy: string;
        rent: string;
        sell: string;
        savedHomes: string;
        signIn: string;
        signOut: string;
        admin: string;
    };
    locale: string;
}

export function NavBar({ dict, locale }: NavBarProps) {
    const [user, setUser] = useState<any>(null);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const checkSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            setUser(session?.user || null);
            if (session?.user) {
                const { data: role } = await supabase.rpc('get_my_role');
                setIsAdmin(role === 'admin');
            } else {
                setIsAdmin(false);
            }
        };

        checkSession();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (_event, session) => {
                setUser(session?.user || null);
                if (session?.user) {
                    const { data: role } = await supabase.rpc('get_my_role');
                    setIsAdmin(role === 'admin');
                } else {
                    setIsAdmin(false);
                }
            }
        );

        return () => subscription.unsubscribe();
    }, []);



    return (
        <nav className="sticky top-0 z-50 bg-background-light/95 backdrop-blur-md border-b border-nordic-dark/10 ">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
                        <div className="w-8 h-8 rounded-lg bg-nordic-dark flex items-center justify-center">
                            <span className="material-icons text-white text-lg">apartment</span>
                        </div>
                        <span className="text-xl font-semibold tracking-tight text-nordic-dark">LuxeEstate</span>
                    </Link>
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="#" className="text-mosque font-medium text-sm border-b-2 border-mosque px-1 py-1">{dict.buy}</Link>
                        <Link href="#" className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all">{dict.rent}</Link>
                        <Link href="#" className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all">{dict.sell}</Link>
                        <Link href="#" className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all">{dict.savedHomes}</Link>
                    </div>
                    <div className="flex items-center space-x-6">
                        <button className="text-nordic-dark hover:text-mosque transition-colors">
                            <span className="material-icons">search</span>
                        </button>
                        <button className="text-nordic-dark hover:text-mosque transition-colors relative">
                            <span className="material-icons">notifications_none</span>
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-background-light "></span>
                        </button>
                        {user ? (
                            <div className="relative group ml-2 pl-2 border-l border-nordic-dark/10 flex items-center gap-2">
                                <button className="flex items-center gap-2 outline-none">
                                    <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-transparent hover:ring-mosque transition-all">
                                        <img
                                            alt={user.user_metadata?.full_name || "Profile"}
                                            className="w-full h-full object-cover"
                                            src={user.user_metadata?.avatar_url || "https://ui-avatars.com/api/?name=" + (user.user_metadata?.full_name || "User")}
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.onerror = null; // Prevent infinite loops
                                                target.src = "https://ui-avatars.com/api/?name=" + (user.user_metadata?.full_name || "User") + "&background=random";
                                            }}
                                            referrerPolicy="no-referrer"
                                        />
                                    </div>
                                </button>
                                {/* Dropdown menu for logout */}
                                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-soft opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-nordic-dark/10 p-2">
                                    <div className="px-3 py-2 border-b border-nordic-dark/10 mb-1">
                                        <p className="text-sm font-medium text-nordic-dark truncate">
                                            {user.user_metadata?.full_name || 'User'}
                                        </p>
                                        <p className="text-xs text-nordic-dark/60 truncate">
                                            {user.email}
                                        </p>
                                    </div>
                                    <form action="/auth/signout" method="POST" className="w-full">
                                        <button
                                            type="submit"
                                            className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2"
                                        >
                                            <span className="material-icons text-sm">logout</span>
                                            {dict.signOut}
                                        </button>
                                    </form>
                                </div>
                                {isAdmin && (
                                    <Link
                                        href="/admin"
                                        className="hidden sm:flex items-center gap-2 px-4 py-2 bg-mosque/10 text-mosque hover:bg-mosque hover:text-white rounded-xl text-sm font-semibold transition-all border border-mosque/20 whitespace-nowrap"
                                    >
                                        <span className="material-icons text-[18px]">dashboard</span>
                                        {dict.admin}
                                    </Link>
                                )}
                            </div>
                        ) : (
                            <Link href="/login" className="flex items-center gap-2 pl-2 border-l border-nordic-dark/10 ml-2 group">
                                <span className="text-nordic-dark font-medium text-sm px-2 py-1 group-hover:text-mosque transition-colors">{dict.signIn}</span>
                            </Link>
                        )}
                        <div className="pl-4 ml-2 border-l border-nordic-dark/10">
                            <LanguageSelector currentLocale={locale} />
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
