'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    totalCount: number;
}

export function Pagination({ currentPage, totalPages, totalCount }: PaginationProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const createPageURL = useCallback(
        (page: number) => {
            const params = new URLSearchParams(searchParams.toString());
            params.set('page', page.toString());
            return `${pathname}?${params.toString()}`;
        },
        [pathname, searchParams]
    );

    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="mt-12 flex flex-col items-center gap-4">
            {/* Page count info */}
            <p className="text-sm text-nordic-muted">
                Showing page <span className="font-medium text-nordic-dark">{currentPage}</span> of{' '}
                <span className="font-medium text-nordic-dark">{totalPages}</span> &mdash;{' '}
                <span className="font-medium text-nordic-dark">{totalCount}</span> listings total
            </p>

            {/* Pagination controls */}
            <div className="flex items-center gap-2">
                {/* Previous */}
                <button
                    onClick={() => router.push(createPageURL(currentPage - 1))}
                    disabled={currentPage <= 1}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white border border-nordic-dark/10 hover:border-mosque hover:text-mosque text-nordic-dark text-sm font-medium rounded-lg transition-all hover:shadow-md disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-nordic-dark/10 disabled:hover:text-nordic-dark disabled:hover:shadow-none"
                    aria-label="Previous page"
                >
                    <span className="material-icons text-base">arrow_back_ios</span>
                    Prev
                </button>

                {/* Page numbers */}
                <div className="flex items-center gap-1.5">
                    {pages.map((page) => (
                        <button
                            key={page}
                            onClick={() => router.push(createPageURL(page))}
                            className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${page === currentPage
                                    ? 'bg-mosque text-white shadow-md'
                                    : 'bg-white border border-nordic-dark/10 text-nordic-dark hover:border-mosque hover:text-mosque hover:shadow-md'
                                }`}
                            aria-label={`Page ${page}`}
                            aria-current={page === currentPage ? 'page' : undefined}
                        >
                            {page}
                        </button>
                    ))}
                </div>

                {/* Next */}
                <button
                    onClick={() => router.push(createPageURL(currentPage + 1))}
                    disabled={currentPage >= totalPages}
                    className="flex items-center gap-1.5 px-4 py-2 bg-white border border-nordic-dark/10 hover:border-mosque hover:text-mosque text-nordic-dark text-sm font-medium rounded-lg transition-all hover:shadow-md disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-nordic-dark/10 disabled:hover:text-nordic-dark disabled:hover:shadow-none"
                    aria-label="Next page"
                >
                    Next
                    <span className="material-icons text-base">arrow_forward_ios</span>
                </button>
            </div>
        </div>
    );
}
