"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import {
    LayoutDashboard,
    Target,
    Map,
    BookOpen,
    Bot,
    ChartNoAxesCombined,
    CalendarDays,
    Bookmark,
    Settings,
    GraduationCap,
} from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"

const items = [
    { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { title: "My Goals", url: "/dashboard/mygoals", icon: Target },
    { title: "My Roadmaps", url: "/dashboard/roadmap", icon: Map },
    { title: "Learning", url: "/dashboard/learning", icon: BookOpen },
    { title: "AI Assistant", url: "/dashboard/aiassistant", icon: Bot },
    { title: "Progress", url: "/dashboard/progress", icon: ChartNoAxesCombined },
    { title: "Calendar", url: "/dashboard/calendar", icon: CalendarDays },
    { title: "Saved", url: "/dashboard/saved", icon: Bookmark },
]

export function AppSidebar() {
    const pathname = usePathname()

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            render={<Link href="/dashboard" />}
                            tooltip="RoadUNI"
                            className="group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center [&_svg]:!size-8"
                        >
                            <GraduationCap className="size-8 shrink-0" />
                            <span className="truncate text-lg font-bold group-data-[collapsible=icon]:hidden">
                                RoadUNI
                            </span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.url}>
                                    <SidebarMenuButton
                                        render={<Link href={item.url} />}
                                        isActive={pathname === item.url}
                                        tooltip={item.title}
                                    >
                                        <item.icon />
                                        <span>{item.title}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            render={<Link href="/dashboard/settings" />}
                            isActive={pathname === "/dashboard/settings"}
                            tooltip="Settings"
                        >
                            <Settings />
                            <span>Settings</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}
