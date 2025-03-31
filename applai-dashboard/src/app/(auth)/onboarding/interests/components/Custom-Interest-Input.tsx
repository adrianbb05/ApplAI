"use client"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { predefinedInterests } from "@/lib/constants/interests"
import { useUserStore } from "@/lib/store"
import { zodResolver } from "@hookform/resolvers/zod"
import { Plus } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

const FormSchema = z.object({
  customInterest: z.string(),
})

export default function CustomInterestInput() {
  const { user, addInterest } = useUserStore()

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      customInterest: "",
    },
  })

  function onSubmit(formData: z.infer<typeof FormSchema>) {
    if (!formData.customInterest.trim()) return

    const normalizedInterest = formData.customInterest.trim()
    const existsInPredefined = predefinedInterests.some(
      (interest) => interest.toLowerCase() === normalizedInterest.toLowerCase()
    )

    const alreadyAdded = user?.interests?.some(
      (interest) => interest.toLowerCase() === normalizedInterest.toLowerCase()
    )

    if (!alreadyAdded) {
      if (existsInPredefined) {
        const predefinedInterest = predefinedInterests.find(
          (interest) =>
            interest.toLowerCase() === normalizedInterest.toLowerCase()
        )
        addInterest(predefinedInterest || normalizedInterest)
      } else {
        addInterest(normalizedInterest)
      }
    }

    form.reset()
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-row items-end"
      >
        <FormField
          control={form.control}
          name="customInterest"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Add Custom Interest</FormLabel>
              <FormControl>
                <Input
                  placeholder="Custom Interest"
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
