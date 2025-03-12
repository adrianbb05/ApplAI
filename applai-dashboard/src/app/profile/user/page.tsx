"use client"

import React, { useState } from "react"
import { addUser } from "@services/userService"
import { redirect } from "next/navigation"

export default function UserInputs() {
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

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setAddress((prevAddress) => ({
      ...prevAddress,
      [name]: value,
    }))
  }

  const handleUserChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    const { name, value } = e.target
    setProfile((prevUser) => ({
      ...prevUser,
      [name]: value,
    }))
  }

  const handleSubmit = () => {
    addUser(address, profile).then((res) => {
      if (res) {
        redirect("/profile/skills")
      }
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <h2>Address</h2>
        <input
          type="text"
          name="street"
          placeholder="Street"
          value={address.street}
          onChange={handleAddressChange}
        />
        <input
          type="text"
          name="postalCode"
          placeholder="Postal Code"
          value={address.postalCode}
          onChange={handleAddressChange}
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={address.city}
          onChange={handleAddressChange}
        />
        <input
          type="text"
          name="country"
          placeholder="Country"
          value={address.country}
          onChange={handleAddressChange}
        />
      </div>
      <div>
        <h2>User</h2>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={profile.firstName}
          onChange={handleUserChange}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={profile.lastName}
          onChange={handleUserChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={profile.email}
          onChange={handleUserChange}
        />
        <input
          type="text"
          name="phoneNumber"
          placeholder="Phone Number"
          value={profile.phoneNumber}
          onChange={handleUserChange}
        />
      </div>
      <button type="button" onClick={handleSubmit}>
        Next
      </button>
    </form>
  )
}
