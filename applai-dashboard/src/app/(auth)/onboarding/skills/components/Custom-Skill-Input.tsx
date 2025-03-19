"use client"

import { useUserStore } from "@/lib/store"
import { predefinedSkills } from "@/lib/constants/skills"
import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const FormSchema = z.object({
  customSkill: z.string(),
})

export default function CustomSkillInput() {
  const { user, addSkill } = useUserStore()

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      customSkill: "",
    },
  })

  function onSubmit(formData: z.infer<typeof FormSchema>) {
    if (!formData.customSkill.trim()) return

    const normalizedSkill = formData.customSkill.trim()
    const existsInPredefined = predefinedSkills.some(
      (skill) => skill.toLowerCase() === normalizedSkill.toLowerCase()
    )

    const alreadyAdded = user?.skills?.some(
      (skill) => skill.toLowerCase() === normalizedSkill.toLowerCase()
    )

    if (!alreadyAdded) {
      if (existsInPredefined) {
        const predefinedSkill = predefinedSkills.find(
          (skill) => skill.toLowerCase() === normalizedSkill.toLowerCase()
        )
        addSkill(predefinedSkill || normalizedSkill)
      } else {
        addSkill(normalizedSkill)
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
          name="customSkill"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Add Custom Skill</FormLabel>
              <FormControl>
                <Input
                  placeholder="Custom Skill"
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
