"use client"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useUserStore } from "@/lib/store"
import { createClient } from "@/lib/supabase/client"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { LanguageCombobox } from "./LanguageCombobox"
import { Button } from "@/components/ui/button"

const FormSchema = z.object({
  firstName: z.string().min(1, {
    message: "Please enter a first name",
  }),
  lastName: z.string().min(1, {
    message: "Please enter a last name",
  }),
  email: z.string().min(1, {
    message: "Please enter an email",
  }),
  phone: z.string().min(1, {
    message: "Please enter a phone number",
  }),
  street: z.string().min(1, {
    message: "Please enter a street",
  }),
  zipCode: z.string().min(1, {
    message: "Please enter a zip code",
  }),
  city: z.string().min(1, {
    message: "Please enter a city",
  }),
  country: z.string().min(1, {
    message: "Please enter a country",
  }),
})

export default function UserForm() {
  const { user, setUser } = useUserStore()
  const supabase = createClient()
  const router = useRouter()
  const [userId, setUserId] = useState<string>("")

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      firstName: user?.information?.firstName || "",
      lastName: user?.information?.lastName || "",
      email: user?.information?.email || "",
      phone: user?.information?.phone || "",
      street: user?.information?.street || "",
      zipCode: user?.information?.zipCode || "",
      city: user?.information?.city || "",
      country: user?.information?.country || "",
    },
  })

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()

      if (data.user) {
        setUserId(data.user?.id)
      }

      if (data.user?.email) {
        form.setValue("email", data.user.email)
      }
      if (data.user?.phone) {
        form.setValue("phone", data.user.phone)
      }
    }
    getUser()
  }, [])

  function onSubmit(formData: z.infer<typeof FormSchema>) {
    setUser({
      id: userId,
      information: formData,
      skills: user?.skills || [],
      interests: user?.interests || [],
    })
    router.push("/onboarding/skills")
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex h-full w-full flex-col items-end justify-between"
      >
        <div className="flex flex-col gap-4 ">
          <div className="flex w-full flex-row items-start justify-between gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Last Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="flex w-full flex-row items-start justify-between gap-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="john.doe@example.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input placeholder="0283729" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="flex w-full flex-row items-start justify-between gap-4">
            <FormField
              control={form.control}
              name="street"
              render={({ field }) => (
                <FormItem className="w-[600px]">
                  <FormLabel>Street</FormLabel>
                  <FormControl>
                    <Input
                      className="w-[600px]"
                      placeholder="Main St. 35A"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="zipCode"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>ZIP Code</FormLabel>
                  <FormControl>
                    <Input placeholder="10001" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="flex w-full flex-row items-start justify-between gap-4">
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>City</FormLabel>
                  <FormControl>
                    <Input placeholder="New York" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country</FormLabel>
                  <FormControl>
                    <LanguageCombobox field={field} form={form} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <Button className="w-[200px]" type="submit">
          Next
        </Button>
      </form>
    </Form>
  )
}
