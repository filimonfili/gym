import { createFileRoute, Outlet, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({ component: Dashboard });

import {
  ChartPieIcon,
  ChartSplineIcon,
  HashIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { ModeToggle } from "@/components/mode-toggle";
import ProfileDropdown from "@/components/dropdown-profile";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";

function Dashboard() {
  return (
    <div className="flex min-h-dvh w-full">
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <a href="#">
                        <span>Gym's name</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Pages</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/dashboard">
                        <ChartSplineIcon />
                        <span>Dash Board</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/dashboard/table">
                        <UsersIcon />
                        <span>All Members</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/dashboard/soondue">
                        <ChartPieIcon />
                        <span>Members due soon</span>
                      </Link>
                    </SidebarMenuButton>
                    <SidebarMenuBadge className="bg-primary/10 rounded-full">
                      3
                    </SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/dashboard/pastdue">
                        <HashIcon />
                        <span>Overdue payment</span>
                      </Link>
                    </SidebarMenuButton>
                    <SidebarMenuBadge className="bg-primary/10 rounded-full">
                      3
                    </SidebarMenuBadge>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>Supporting Features</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/dashboard/account">
                        <SettingsIcon />
                        <span>MyAccount</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <div className="flex flex-1 flex-col">
          <header className="container bg-card sticky top-0 z-50 flex h-13.75 items-center  gap-8 border-b px-4 py-2 sm:px-6">
            <SidebarTrigger className="[&_svg]:!size-5" />
            <ModeToggle />
            <ProfileDropdown
              trigger={
                <Avatar className="w-8">
                  <AvatarImage src="https://t4.ftcdn.net/jpg/14/20/16/07/360_F_1420160780_FUWXCiVa6I1RCoglVLURchS0DvHHWYrq.jpg" />
                  <AvatarFallback>admin</AvatarFallback>
                </Avatar>
              }
            />
          </header>

          <main className="size-full flex-1 px-4 py-6 sm:px-6">
            <Card className="h-250">
              <CardContent className="h-full">
                <Outlet />
              </CardContent>
            </Card>
          </main>
          <footer className="bg-card h-10 border-t px-4 sm:px-6">
            <div className="border-card-foreground/10 h-full ">
              copyright © 2025 Gym Management App design by Nexel Designs
            </div>
          </footer>
        </div>
      </SidebarProvider>
    </div>
  );
}
