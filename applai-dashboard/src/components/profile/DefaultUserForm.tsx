"use client"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@components/ui/form"
import { Input } from "@components/ui/input"
import { CountryCombobox } from "@components/profile/CountryCombobox"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { UserProfile } from "@lib/store"
import { Button } from "@components/ui/button"

export const DefaultUserFormSchema = z.object({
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

interface Props {
  onChange?: (formData: z.infer<typeof DefaultUserFormSchema>) => void
  onSubmit?: (formData: z.infer<typeof DefaultUserFormSchema>) => void
  user: UserProfile | null
}

function DefaultUserForm({ onSubmit, user, onChange }: Props) {
  const form = useForm<z.infer<typeof DefaultUserFormSchema>>({
    resolver: zodResolver(DefaultUserFormSchema),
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

  const handleChange = (formData: z.infer<typeof DefaultUserFormSchema>) => {
    if (onChange) {
      onChange(formData)
    }
  }

  return (
    <Form {...form}>
      <form
        onChange={() => handleChange(form.getValues())}
        onSubmit={onSubmit ? form.handleSubmit(onSubmit) : undefined}
        className="flex h-full w-full flex-col items-end justify-between"
      >
        <div className="flex w-full flex-col gap-4">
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
                <FormItem className="w-full">
                  <FormLabel>Street</FormLabel>
                  <FormControl>
                    <Input placeholder="Main St. 35A" {...field} />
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
                <FormItem className="w-full">
                  <FormLabel>Country</FormLabel>
                  <FormControl>
                    <CountryCombobox field={field} form={form} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        {onSubmit ? (
          <Button type="submit" variant="primary">
            {"Next"}
          </Button>
        ) : null}
      </form>
    </Form>
  )
}

export { DefaultUserForm }
