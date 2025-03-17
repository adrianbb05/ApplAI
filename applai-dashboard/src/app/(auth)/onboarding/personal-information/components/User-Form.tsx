"use client"

import Button from "@/components/Button"
import Input from "@/components/Input"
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
          <Input
            label="First Name"
            type="text"
            name="firstName"
            id="firstName"
            required
            defaultValue={user?.information?.firstName || ""}
          />
        </div>
        <div className="mb-6 w-full">
          <Input
            label="Last name"
            type="text"
            name="lastName"
            id="lastName"
            required
            defaultValue={user?.information?.lastName || ""}
          />
        </div>
      </div>
      <div className="flex w-full flex-row justify-between gap-4">
        <div className="mb-6 w-full">
          <Input
            label="Email"
            type="email"
            name="email"
            id="email"
            required
            defaultValue={user?.information?.email || ""}
          />
        </div>
        <div className="mb-6 w-full">
          <Input
            label="Phone"
            type="tel"
            name="phone"
            id="phone"
            defaultValue={user?.information?.phone || ""}
          />
        </div>
      </div>
      <div className="flex w-full flex-row justify-between gap-4">
        <div className="mb-6 w-full">
          <Input
            label="Street"
            type="text"
            name="street"
            id="street"
            defaultValue={user?.information?.street || ""}
          />
        </div>
        <div className="mb-6 w-full">
          <Input
            label="ZIP Code"
            type="text"
            name="zipCode"
            id="zipCode"
            defaultValue={user?.information?.zipCode || ""}
          />
        </div>
      </div>
      <div className="flex w-full flex-row justify-between gap-4">
        <div className="mb-6 w-full">
          <Input
            label="City"
            type="text"
            name="city"
            id="city"
            defaultValue={user?.information?.city || ""}
          />
        </div>
        <div className="mb-6 w-full">
          <Input
            label="Country"
            type="text"
            name="country"
            id="country"
            defaultValue={user?.information?.country || ""}
          />
        </div>
      </div>
      <div className="mt-6">
        <Button type="submit">Continue</Button>
      </div>
    </form>
  )
}
