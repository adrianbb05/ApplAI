"use client"

import { Button } from "@components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@components/ui/form"
import { Input } from "@components/ui/input"
import { useUserStore } from "@lib/store"
import { zodResolver } from "@hookform/resolvers/zod"
import { Plus } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

const FormSchema = z.object({
  customItem: z.string(),
})

interface CustomInputProps {
  placeholder: string
  userItemsKey: "skills" | "interests"
  predefinedItems: string[]
}

export default function CustomInput({
  placeholder,
  userItemsKey,
  predefinedItems,
}: CustomInputProps) {
  const { user, addSkill, addInterest } = useUserStore()

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      customItem: "",
    },
  })

  function onSubmit(formData: z.infer<typeof FormSchema>) {
    if (!formData.customItem.trim()) return

    const normalizedItem = formData.customItem.trim()
    const existsInPredefined = predefinedItems.some(
      (item) => item.toLowerCase() === normalizedItem.toLowerCase()
    )

    const alreadyAdded = user?.[userItemsKey]?.some(
      (item) => item.toLowerCase() === normalizedItem.toLowerCase()
    )

    if (!alreadyAdded) {
      if (existsInPredefined) {
        const predefinedItem = predefinedItems.find(
          (item) => item.toLowerCase() === normalizedItem.toLowerCase()
        )
        userItemsKey === "skills"
          ? addSkill(predefinedItem || normalizedItem)
          : addInterest(predefinedItem || normalizedItem)
      } else {
        userItemsKey === "skills"
          ? addSkill(normalizedItem)
          : addInterest(normalizedItem)
      }
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-row items-end"
      >
        <FormField
          control={form.control}
          name="customItem"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Add {placeholder}</FormLabel>
              <FormControl>
                <Input
                  placeholder={placeholder}
                  className="rounded-r-none"
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button
          className="border-l-1 w-fit rounded-l-none border-l-white/10"
          type="submit"
        >
          <Plus size={18} />
          Add
        </Button>
      </form>
    </Form>
  )
}
