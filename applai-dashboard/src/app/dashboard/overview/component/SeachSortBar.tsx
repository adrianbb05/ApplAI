import React, { forwardRef } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select"
import { Input } from "@/components/ui/input"

export type SortOrder = "date-desc" | "date-asc" | "title-asc" | "title-desc"

interface SearchSortBarProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
  sortOrder: SortOrder
  setSortOrder: (order: SortOrder) => void
}

/**
 * SearchSortBar component for filtering and sorting cover letters.
 *
 * @param {SearchSortBarProps} props - The search term, setter, sort order, and setter.
 * @param {React.Ref<HTMLInputElement>} ref - Forwarded ref for the search input.
 *
 * The ref is forwarded to the input to allow the parent component to control focus.
 * This prevents the input from losing focus on parent re-renders, as React will
 * preserve the input element and its focus state as long as the ref and component
 * identity remain stable.
 *
 * The `autoFocus` prop ensures the input is focused on an initial mount.
 */
function SearchSortBar(
  { searchTerm, setSearchTerm, sortOrder, setSortOrder }: SearchSortBarProps,
  ref: React.Ref<HTMLInputElement>
) {
  return (
    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <Input
        ref={ref}
        type="text"
        placeholder="Search cover letters..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        autoFocus
        className="ounded border px-3 py-2 focus:border-blue-500 focus:outline-none "
      />
      <Select
        value={sortOrder}
        onValueChange={(e) => setSortOrder(e as SortOrder)}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Theme" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="date-desc">Newest first</SelectItem>
          <SelectItem value="date-asc">Oldest first</SelectItem>
          <SelectItem value="title-asc">Title A-Z</SelectItem>
          <SelectItem value="title-desc">Title Z-A</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

/**
 * ForwardedSearchSortBar wraps SearchSortBar with React.forwardRef to allow
 * parent components to pass a ref for focus management.
 */
export const ForwardedSearchSortBar = forwardRef(SearchSortBar)
