import React, { forwardRef, Ref, useEffect } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@components/ui/select"
import { Input } from "@components/ui/input"

export type SortOrder = "date-desc" | "date-asc" | "title-asc" | "title-desc"

export interface SelectItemOption {
  value: string
  label: string
}

interface SearchSortBarProps<T extends string> {
  searchTerm: string
  setSearchTerm: (term: string) => void
  selectValue: T
  setSelectValue: (value: T) => void
  selectItems: SelectItemOption[]
  selectPlaceholder?: string
}

function SearchSortBar<T extends string>(
  {
    searchTerm,
    setSearchTerm,
    selectValue,
    setSelectValue,
    selectItems,
    selectPlaceholder = "Select...",
  }: SearchSortBarProps<T>,
  ref: Ref<HTMLInputElement>
) {
  useEffect(() => {
    if (!selectValue && selectItems.length > 0) {
      setSelectValue(selectItems[0].value as T)
    }
  }, [selectValue, selectItems, setSelectValue])

  return (
    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <Input
        ref={ref}
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        autoFocus
        className="rounded border px-3 py-2 focus:border-blue-500 focus:outline-none"
      />
      <Select value={selectValue} onValueChange={(e) => setSelectValue(e as T)}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder={selectPlaceholder} />
        </SelectTrigger>
        <SelectContent>
          {selectItems.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export const ForwardedSearchSortBar = forwardRef(SearchSortBar) as <
  T extends string,
>(
  props: SearchSortBarProps<T> & { ref?: React.Ref<HTMLInputElement> }
) => ReturnType<typeof SearchSortBar>
