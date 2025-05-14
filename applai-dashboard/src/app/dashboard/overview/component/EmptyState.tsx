import {
  SearchSortBar,
  SortOrder,
} from "@/app/dashboard/overview/component/SeachSortBar"
import { NoCoverLettersFound } from "@/app/dashboard/overview/component/NoCoverLettersFound"
import React from "react"

export function EmptyState({
  searchTerm,
  setSearchTerm,
  sortOrder,
  setSortOrder,
}: {
  searchTerm: string
  setSearchTerm: (term: string) => void
  sortOrder: SortOrder
  setSortOrder: (order: SortOrder) => void
}) {
  return (
    <>
      <SearchSortBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      <NoCoverLettersFound />
    </>
  )
}
