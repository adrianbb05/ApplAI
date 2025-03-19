"use client"

import { Check, ChevronsUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

import { ControllerRenderProps, UseFormReturn } from "react-hook-form"
import countries from "world-countries"
import { FormControl } from "@/components/ui/form"

const countryList = countries.map((country) => ({
  label: country.name.common,
}))

interface CountryComboboxProps {
  field: ControllerRenderProps<any>
  form: UseFormReturn<any>
}

export function CountryCombobox({ field, form }: CountryComboboxProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <FormControl>
          <Button
            role="combobox"
            className={cn(
              " h-fit w-full justify-between active:border-white/10",
              !field.value && "text-monochrome-200"
            )}
          >
            {field.value
              ? countryList.find((language) => language.label === field.value)
                  ?.label
              : "Select country"}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </FormControl>
      </PopoverTrigger>
      <PopoverContent className="w-full rounded border-white/10 bg-[#1b1922] p-0">
        <Command className="w-[615px]">
          <CommandInput placeholder="Search Country" className="w-full" />
          <CommandList>
            <CommandEmpty>No Country found.</CommandEmpty>
            <CommandGroup>
              {countryList.map((country) => (
                <CommandItem
                  className="h-11 cursor-pointer"
                  value={country.label}
                  key={country.label}
                  onSelect={() => {
                    form.setValue("country", country.label)
                  }}
                >
                  {country.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      country.label === field.value
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
