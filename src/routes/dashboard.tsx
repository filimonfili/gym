import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import Table from "@/routes/dashboard/table";

export const Route = createFileRoute("/dashboard")({ component: Dashboard });

import {
  ShieldBanIcon,
  LayoutDashboardIcon,
  SettingsIcon,
  UsersIcon,
  TableOfContentsIcon,
  DollarSignIcon,
  HandCoinsIcon,
  PointerIcon,
  UserRoundPenIcon,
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
import { useRouterState } from "@tanstack/react-router";

function Dashboard() {
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });

  const isDashboardHome = pathname === "/dashboard";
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
                        <img
                          src="https://framerusercontent.com/images/dIbufrGN0147wAbDQhPOQQ9XAyQ.png?width=700&height=696&fit=contain"
                          alt="gym logo"
                          className="w-8 rounded-full"
                        />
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
                        <LayoutDashboardIcon />
                        <span>Dash Board</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/dashboard/table">
                        <UsersIcon />
                        <span>Gym Members</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/dashboard/soondue">
                        <HandCoinsIcon />
                        <span>Payment Due </span>
                      </Link>
                    </SidebarMenuButton>
                    <SidebarMenuBadge className="bg-primary/10 rounded-full">
                      3
                    </SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/dashboard/pastdue">
                        <ShieldBanIcon />
                        <span>Payment Over Due</span>
                      </Link>
                    </SidebarMenuButton>
                    <SidebarMenuBadge className="bg-primary/10 rounded-full">
                      5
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
                      <Link to="/dashboard">
                        <DollarSignIcon />
                        <span>Pricing</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/dashboard">
                        <TableOfContentsIcon />
                        <span>Content Management</span>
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
                      <Link to="/dashboard">
                        <MailIcon />
                        <span>Message</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/dashboard">
                        <PointerIcon />
                        <span>Feedback</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/dashboard/account">
                        <UserRoundPenIcon />
                        <span>MyAccount</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>

                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link to="/">
                        <SettingsIcon />
                        <span>System Config</span>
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

          <main className="size-full flex-1 px-4 py-6 sm:px-6 space-y-6">
            {/* Child routes */}
            <Card>
              <CardContent>
                <Outlet />
              </CardContent>
            </Card>

            {/* Dashboard-only widgets */}
            {isDashboardHome && (
              <>
                <Card>
                  <CardContent>
                    <div className="mx-auto w-full max-w-6xl">
                      <ChartAreaInteractive />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent>
                    <div className="container mx-auto py-10 w-full max-w-6xl">
                      <Table />
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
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
