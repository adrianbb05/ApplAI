import {
  ForwardedSearchSortBar,
  SelectItemOption,
  SortOrder,
} from "@components/SeachSortBar"
import React, { RefObject } from "react"

const sortOptions: SelectItemOption[] = [
  { value: "date-desc", label: "Newest first" },
  { value: "date-asc", label: "Oldest first" },
  { value: "title-asc", label: "Title A-Z" },
  { value: "title-desc", label: "Title Z-A" },
]

type Props = {
  searchTerm: string
  setSearchTerm: (v: string) => void
  sortOrder: SortOrder
  setSortOrder: (v: SortOrder) => void
  inputRef: RefObject<HTMLInputElement | null>
}

export function CoverLetterSearchSortBar({
  searchTerm,
  setSearchTerm,
  sortOrder,
  setSortOrder,
  inputRef,
}: Props) {
  return (
    <ForwardedSearchSortBar
      ref={inputRef}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      selectValue={sortOrder}
      setSelectValue={setSortOrder}
      selectItems={sortOptions}
      selectPlaceholder="Sort by"
    />
  )
}
