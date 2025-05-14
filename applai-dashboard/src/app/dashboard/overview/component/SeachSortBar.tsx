import React from "react"

export type SortOrder = "date-desc" | "date-asc" | "title-asc" | "title-desc"

interface SearchSortBarProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
  sortOrder: SortOrder
  setSortOrder: (order: SortOrder) => void
}

export function SearchSortBar({
  searchTerm,
  setSearchTerm,
  sortOrder,
  setSortOrder,
}: SearchSortBarProps) {
  return (
    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <input
        type="text"
        placeholder="Search cover letters..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none sm:w-64"
      />
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value as SortOrder)}
        className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none sm:w-48"
      >
        <option value="date-desc">Newest first</option>
        <option value="date-asc">Oldest first</option>
        <option value="title-asc">Title A-Z</option>
        <option value="title-desc">Title Z-A</option>
      </select>
    </div>
  )
}
