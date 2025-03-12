"use client"

import React, { useState, useEffect } from "react"
import { addUser } from "@services/userService"
import Button from "@/components/Button"
import { createClient } from "@/lib/supabase/client"

export default function Page() {
  const [address, setAddress] = useState({
    street: "",
    postalCode: "",
    city: "",
    country: "",
  })

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    addressId: 0,
    phoneNumber: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Try to pre-fill email from authenticated user
  useEffect(() => {
    const fetchUserEmail = async () => {
      const supabase = createClient()
      const { data } = await supabase.auth.getUser()
      if (data.user?.email) {
        setProfile((prev) => ({ ...prev, email: data.user.email || "" }))
      }
    }

    fetchUserEmail()
  }, [])

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear error when field is edited
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleUserChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear error when field is edited
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // Required fields validation
    if (!profile.firstName.trim())
      newErrors.firstName = "First name is required"
    if (!profile.lastName.trim()) newErrors.lastName = "Last name is required"
    if (!profile.email.trim()) newErrors.email = "Email is required"
    if (!address.city.trim()) newErrors.city = "City is required"
    if (!address.country.trim()) newErrors.country = "Country is required"

    // Email validation
    if (profile.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      await addUser(address, profile)
      window.location.href = "/onboarding/skills" // Using window.location for client component
    } catch (error) {
      console.error("Error saving profile:", error)
      setIsSubmitting(false)
      alert("Failed to save your information. Please try again.")
    }
  }

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Your Information</h1>
      <p className="mb-6 text-gray-600">
        Please tell us about yourself to personalize your experience
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-xl font-medium">Personal Details</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={profile.firstName}
                onChange={handleUserChange}
                className={`w-full rounded border p-2 ${errors.firstName ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={profile.lastName}
                onChange={handleUserChange}
                className={`w-full rounded border p-2 ${errors.lastName ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={profile.email}
                onChange={handleUserChange}
                className={`w-full rounded border p-2 ${errors.email ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Phone Number (Optional)
              </label>
              <input
                type="text"
                name="phoneNumber"
                placeholder="Phone Number"
                value={profile.phoneNumber}
                onChange={handleUserChange}
                className="w-full rounded border border-gray-300 p-2"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-medium">Address</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium">
                Street (Optional)
              </label>
              <input
                type="text"
                name="street"
                placeholder="Street"
                value={address.street}
                onChange={handleAddressChange}
                className="w-full rounded border border-gray-300 p-2"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Postal Code (Optional)
              </label>
              <input
                type="text"
                name="postalCode"
                placeholder="Postal Code"
                value={address.postalCode}
                onChange={handleAddressChange}
                className="w-full rounded border border-gray-300 p-2"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">City</label>
              <input
                type="text"
                name="city"
                placeholder="City"
                value={address.city}
                onChange={handleAddressChange}
                className={`w-full rounded border p-2 ${errors.city ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.city && (
                <p className="mt-1 text-sm text-red-500">{errors.city}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Country</label>
              <input
                type="text"
                name="country"
                placeholder="Country"
                value={address.country}
                onChange={handleAddressChange}
                className={`w-full rounded border p-2 ${errors.country ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.country && (
                <p className="mt-1 text-sm text-red-500">{errors.country}</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Next"}
          </Button>
        </div>
      </form>
    </div>
  )
}
