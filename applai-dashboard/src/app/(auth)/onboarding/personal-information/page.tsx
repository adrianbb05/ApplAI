import UserForm from "./components/User-Form"

export default function Page() {
  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Your Information</h1>
      <p className="mb-6 text-gray-600">
        Please tell us about yourself to personalize your experience
      </p>
      <UserForm />
    </div>
  )
}
