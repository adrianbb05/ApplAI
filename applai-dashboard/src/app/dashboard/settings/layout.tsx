import Navigation from "./components/Navigation"

export default async function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navigation />
      <div className="px-20">{children}</div>
    </>
  )
}
