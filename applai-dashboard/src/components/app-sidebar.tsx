"use client"

import { Frame, Map, Upload } from "lucide-react"
import * as React from "react"

import { NavGeneration } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useUserStore } from "@/lib/store"
import { toast } from "sonner"

const data = {
  user: {
    name: "ApplAI",
    email: "gmail.com",
  },
  projects: [
    {
      name: "New Cover Letter",
      url: "/dashboard/generate",
      icon: Frame,
    },
    {
      name: "Overview",
      url: "/dashboard/overview",
      icon: Map,
    },
    {
      name: "Upload Writing Samples",
      url: "/dashboard/samples",
      icon: Upload,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useUserStore()

  if (!user) {
    toast.error("Error loading user!")
  } else {
    data.user.email = user.information!.email
    data.user.name = `${user.information!.firstName} ${user.information!.lastName}`
  }

  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <img width={20} src="/logo.svg" />
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">ApplAI</span>
                  <span className="truncate text-xs">SZUT II</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavGeneration tabs={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
