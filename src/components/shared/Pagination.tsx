"use client";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination = ({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationProps) => {
    if (totalPages <= 1) return null;

    return (
        <nav
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
            aria-label="Pagination"
        >
            <button
                type="button"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-[#1D2D44] transition hover:bg-[#E8F1F3] disabled:cursor-not-allowed disabled:opacity-40"
            >
                Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                    <button
                        key={page}
                        type="button"
                        onClick={() => onPageChange(page)}
                        aria-current={
                            currentPage === page ? "page" : undefined
                        }
                        className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition ${
                            currentPage === page
                                ? "bg-[#0F4C5C] text-white"
                                : "border border-gray-200 bg-white text-[#1D2D44] hover:bg-[#E8F1F3]"
                        }`}
                    >
                        {page}
                    </button>
                )
            )}

            <button
                type="button"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-[#1D2D44] transition hover:bg-[#E8F1F3] disabled:cursor-not-allowed disabled:opacity-40"
            >
                Next
            </button>
        </nav>
    );
};

export default Pagination;