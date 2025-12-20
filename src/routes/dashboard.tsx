import { createFileRoute, Outlet, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({ component: Dashboard });

import {
  ChartPieIcon,
  ChartSplineIcon,
  HashIcon,
  SettingsIcon,
  UsersIcon,
  UserIcon,
  DollarSignIcon,
  MessageCircleCodeIcon,
  QrCodeIcon,
  MailIcon,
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
                      <Link to="/dashboard/addmember">
                        <UserIcon />
                        <span>Add Member</span>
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
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/">
                        <DollarSignIcon />
                        <span>Pricing Packages</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/">
                        <MessageCircleCodeIcon />
                        <span>Feedbacks</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/">
                        <QrCodeIcon />
                        <span>QR Management</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/">
                        <MailIcon />
                        <span>Message Broadcast</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <div className="flex flex-1 flex-col">
          <header className="container bg-card sticky top-0 z-50 flex h-13.75 items-center gap-8 border-b px-4 py-2  sm:px-6">
            <SidebarTrigger className="[&_svg]:!size-5" />
            <ModeToggle />

            <div className="ml-auto flex items-center shrink-0">
              <ProfileDropdown
                trigger={
                  <Avatar className="inline-flex h-10 w-10 shrink-0 rounded-full overflow-hidden">
                    <AvatarImage
                      src="https://img.freepik.com/premium-photo/smiling-man-png-sticker-round-badge-transparent-background_53876-996829.jpg?semt=ais_hybrid&w=740&q=80"
                      className="h-full w-full object-cover"
                    />
                    <AvatarFallback className="uppercase">AD</AvatarFallback>
                  </Avatar>
                }
              />
            </div>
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
