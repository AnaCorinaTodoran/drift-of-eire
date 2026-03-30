"use client";

import Link from "next/link";

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
}: {
  currentPage: number;
  totalPages: number;
  basePath: string;
}) {
  if (totalPages <= 1) return null;

  function pageUrl(page: number) {
    return page === 1 ? basePath : `${basePath}?page=${page}`;
  }

  return (
    <nav className="flex items-center justify-center gap-2 mt-16" aria-label="Pagination">
      {currentPage > 1 && (
        <Link
          href={pageUrl(currentPage - 1)}
          className="px-4 py-2 text-sm text-[#9a8e7f] hover:text-[#c8a96e] transition-colors"
        >
          ← Prev
        </Link>
      )}

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Link
          key={page}
          href={pageUrl(page)}
          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm transition-all duration-300 ${
            page === currentPage
              ? "bg-[#c8a96e] text-[#0d0c0a] font-bold"
              : "text-[#9a8e7f] hover:text-[#c8a96e] hover:border hover:border-[#c8a96e]/30"
          }`}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link
          href={pageUrl(currentPage + 1)}
          className="px-4 py-2 text-sm text-[#9a8e7f] hover:text-[#c8a96e] transition-colors"
        >
          Next →
        </Link>
      )}
    </nav>
  );
}
