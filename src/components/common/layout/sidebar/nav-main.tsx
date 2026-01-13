import {
  ChevronRight,
  type LucideIcon,
} from "lucide-react"
import { useLocation, Link } from "@tanstack/react-router"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

import { ICON_MAP } from "@/lib/icons"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: string | LucideIcon
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  const { pathname } = useLocation();

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60 mb-2">
        Platform
      </SidebarGroupLabel>
      <SidebarMenu className="space-y-1">
        {items.map((item) => {
          const isActive = item.url === pathname || item.items?.some(sub => sub.url === pathname);

          return (
            <Collapsible
              key={item.title}
              asChild
              defaultOpen={item.isActive}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    tooltip={item.title}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-foreground"
                        : ""
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon && (
                        (() => {
                          const Icon = typeof item.icon === 'string' ? ICON_MAP[item.icon] : item.icon;
                          return Icon ? (
                            <Icon className={cn(
                              "h-4 w-4 shrink-0 transition-colors duration-200",
                            )} />
                          ) : null;
                        })()
                      )}
                      <span className={cn(isActive && "font-semibold")}>{item.title}</span>
                    </div>
                    {item.items && (
                      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-300 group-data-[state=open]/collapsible:rotate-90 group-data-[state=open]/collapsible:text-sidebar-foreground" />
                    )}
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub className="ml-[1.125rem] mt-1 space-y-1 border-l border-sidebar-border pl-4 py-1">
                    {item.items?.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.title}>
                        <SidebarMenuSubButton asChild>
                          <Link
                            to={subItem.url}
                            className={cn(
                              "block rounded-md py-2 px-3 text-sm transition-all duration-200",
                              pathname === subItem.url
                                ? "bg-primary !text-primary-foreground hover:!bg-primary hover:!text-primary-foreground"
                                : "hover:!text-sidebar-foreground"
                            )}
                          >
                            <span>{subItem.title}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}
