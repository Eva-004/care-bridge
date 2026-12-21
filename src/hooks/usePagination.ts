"use client";

import { useEffect, useState } from "react";

export function usePagination<T>(items: T[], itemsPerPage = 6) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(items.length / itemsPerPage);

    const safeCurrentPage = Math.min(
        currentPage,
        Math.max(totalPages, 1)
    );

    useEffect(() => {
        if (currentPage !== safeCurrentPage) {
            setCurrentPage(safeCurrentPage);
        }
    }, [currentPage, safeCurrentPage]);

    const startIndex = (safeCurrentPage - 1) * itemsPerPage;

    const paginatedItems = items.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    return {
        paginatedItems,
        currentPage: safeCurrentPage,
        totalPages,
        setCurrentPage,
    };
}