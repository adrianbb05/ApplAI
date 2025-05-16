import { AppSidebar } from "@components/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@components/ui/sidebar"
import { createClient } from "@lib/supabase/server"
import { redirect } from "next/navigation"
import { InitializeUser } from "./hooks/InitializeUser"
import {ReactNode} from "react";

export default async function Layout({
  children,
}: {
  children: ReactNode
}) {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/login")
  }

  return (
    <SidebarProvider>
      <InitializeUser />
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
          </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
