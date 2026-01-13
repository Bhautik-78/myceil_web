import * as React from "react"
import { NavMain } from "@/components/common/layout/sidebar/nav-main"
import { NavUser } from "@/components/common/layout/sidebar/nav-user"
import {
    Sidebar as ShadcnSidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarRail,
    SidebarMenu,
    SidebarMenuItem,
    SidebarTrigger,
} from "@/components/ui/sidebar"

// Business Data for ZenOps
const data = {
    user: {
        name: "Ganesh Swami",
        email: "gswami@myceli.com",
        avatar: "https://github.com/shadcn.png",
    },
    navMain: [
        {
            title: "Workflow",
            url: "#",
            icon: "GitBranch",
            isActive: true,
            items: [
                { title: "My Open Packages", url: "/workflow/package" },
                { title: "Search Packages", url: "/workflow/search-packages" },
                { title: "Release Manager", url: "/workflow/release" },
                { title: "Batch Monitor", url: "/workflow/batch-monitor" },
            ],
        },
        {
            title: "Data Management",
            url: "/data-management",
            icon: "Database",
        },
        {
            title: "Enterprise Automation",
            url: "/enterprise-automation",
            icon: "BookOpen",
        },
        {
            title: "Pipeline Management",
            url: "/pipeline-management",
            icon: "GitBranch",
        },
        {
            title: "Data Governance",
            url: "/data-governance",
            icon: "SquareTerminal",
        },
        {
            title: "Administration",
            url: "/administration",
            icon: "Settings2",
        },
    ],
}

export default function AppSidebar({ ...props }: React.ComponentProps<typeof ShadcnSidebar>) {
    return (
        <ShadcnSidebar collapsible="icon" {...props} >
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem className="flex items-center px-1.5">
                        <div className="flex flex-1 items-center gap-3 px-1.5 py-1.5 overflow-hidden group-data-[collapsible=icon]:hidden">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#18181B] shadow-lg ring-1 ring-white/10 transition-all duration-300">
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                                    <path d="M3 9h18" />
                                    <path d="M9 21V9" />
                                </svg>
                            </div>
                            <div className="flex flex-col overflow-hidden transition-all duration-300">
                                <span className="truncate text-sm font-bold tracking-tight text-sidebar-foreground">
                                    Company Name
                                </span>
                                <span className="truncate text-xs font-medium text-muted-foreground/80">
                                    Maybe little text
                                </span>
                            </div>
                        </div>
                        <SidebarTrigger className="-ml-1" />
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={data.navMain} />
            </SidebarContent>

            <SidebarFooter className="border-t border-sidebar-border/50 p-2">
                <NavUser user={data.user} />
            </SidebarFooter>
            <SidebarRail />
        </ShadcnSidebar>
    )
}
