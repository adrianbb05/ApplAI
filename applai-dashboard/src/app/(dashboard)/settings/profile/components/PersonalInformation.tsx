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
import { useUserStore } from "@lib/store"
import { Button } from "@components/ui/button"
import {
  getUserDataFromDB,
  updatePersonalInformation,
} from "@services/db/personalInformationService"
import { toast } from "sonner"
import { useEffect } from "react"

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

export default function PersonalInformation() {
  const { user, setUser } = useUserStore()

  const information = user?.information

  const form = useForm<z.infer<typeof DefaultUserFormSchema>>({
    resolver: zodResolver(DefaultUserFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      street: "",
      zipCode: "",
      city: "",
      country: "",
    },
  })

  // Dynamically update form values when `information` changes
  useEffect(() => {
    if (information) {
      form.reset({
        firstName: information.firstName,
        lastName: information.lastName,
        email: information.email,
        phone: information.phone,
        street: information.street,
        zipCode: information.zipCode,
        city: information.city,
        country: information.country,
      })
    }
  }, [information, form])

  function onSubmit(values: z.infer<typeof DefaultUserFormSchema>) {
    updatePersonalInformation(values)
      .then((success) => {
        if (success) {
          toast.success("Updating Succeeded")
          getUserDataFromDB().then((res) => setUser(res))
        } else {
          toast.error("Error")
        }
      })
      .catch(() => {
        toast.error("Error")
      })
  }

  return (
    <div>
      {information && (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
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
            <Button type="submit" variant="primary" className="mt-8">
              Save Information
            </Button>
          </form>
        </Form>
      )}
    </div>
  )
}
