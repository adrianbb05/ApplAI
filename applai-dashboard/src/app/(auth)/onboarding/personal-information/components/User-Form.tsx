"use client"

import Button from "@/components/Button"
import { useUserStore } from "@/lib/store"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export default function UserForm() {
  const { user, setUser } = useUserStore()
  const supabase = createClient()
  const router = useRouter()

  async function handleSubmit(formData: FormData) {
    const rawFormData = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      street: formData.get("street") as string,
      zipCode: formData.get("zipCode") as string,
      city: formData.get("city") as string,
      country: formData.get("country") as string,
    }

    const { data } = await supabase.auth.getUser()

    if (!data.user?.id) {
      throw new Error("No user found")
    }

    try {
      setUser({
        id: data.user.id,
        information: rawFormData,
        skills: user?.skills || [],
        interests: user?.interests || [],
      })
      router.push("/onboarding/skills")
    } catch (error) {
      console.error("Failed to save user data:", error)
    }
  }
  return (
    <form action={handleSubmit}>
      <div className="flex w-full flex-row justify-between gap-4">
        <div className="mb-6 w-full">
          <label
            htmlFor="firstName"
            className="block text-sm font-medium text-white"
          >
            First Name
          </label>
          <input
            type="text"
            name="firstName"
            id="firstName"
            required
            defaultValue={user?.information?.firstName || ""}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
          />
        </div>
        <div className="mb-6 w-full">
          <label
            htmlFor="lastName"
            className="block text-sm font-medium text-white"
          >
            Last Name
          </label>
          <input
            type="text"
            name="lastName"
            id="lastName"
            required
            defaultValue={user?.information?.lastName || ""}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
          />
        </div>
      </div>
      <div className="flex w-full flex-row justify-between gap-4">
        <div className="mb-6 w-full">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-white"
          >
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            required
            defaultValue={user?.information?.email || ""}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
          />
        </div>
        <div className="mb-6 w-full">
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-white"
          >
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            id="phone"
            defaultValue={user?.information?.phone || ""}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm
                "
          />
        </div>
      </div>
      <div className="flex w-full flex-row justify-between gap-4">
        <div className="mb-6 w-full">
          <label
            htmlFor="street"
            className="block text-sm font-medium text-white"
          >
            Street
          </label>
          <input
            type="text"
            name="street"
            id="street"
            defaultValue={user?.information?.street || ""}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm
                "
          />
        </div>
        <div className="mb-6 w-full">
          <label
            htmlFor="zipCode"
            className="block text-sm font-medium text-white"
          >
            ZIP Code
          </label>
          <input
            type="text"
            name="zipCode"
            id="zipCode"
            defaultValue={user?.information?.zipCode || ""}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm
                "
          />
        </div>
      </div>
      <div className="flex w-full flex-row justify-between gap-4">
        <div className="mb-6 w-full">
          <label
            htmlFor="city"
            className="block text-sm font-medium text-white"
          >
            City
          </label>
          <input
            type="text"
            name="city"
            id="city"
            defaultValue={user?.information?.city || ""}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm
                "
          />
        </div>
        <div className="mb-6 w-full">
          <label
            htmlFor="country"
            className="block text-sm font-medium text-white"
          >
            Country
          </label>
          <input
            type="text"
            name="country"
            id="country"
            defaultValue={user?.information?.country || ""}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm
                "
          />
        </div>
      </div>
      <div className="mt-6">
        <Button type="submit">Continue</Button>
      </div>
    </form>
  )
}
