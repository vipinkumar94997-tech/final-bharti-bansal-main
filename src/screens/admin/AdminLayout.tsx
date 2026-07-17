"use client";

import OptimizedImage from "@/components/OptimizedImage";

import { Navigate, Link } from "@/lib/router-compat";
import type { ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { NavLink } from "@/components/NavLink";
import {
  LayoutDashboard,
  FileText,
  Stethoscope,
  Image as ImageLucide,
  MessageSquare,
  HelpCircle,
  Settings,
  LogOut,
  Home,
  ArrowLeftRight,
  Video,
  CalendarCheck,
  Search,
  Mail,
  Code2,
  ImageIcon,
  MapPin,
  ShieldAlert,
} from "lucide-react";
import logo from "@/assets/logo.png";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const menuItems = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Appointments", url: "/admin/appointments", icon: CalendarCheck },
  { title: "Leads", url: "/admin/leads", icon: Mail },
  { title: "Treatments", url: "/admin/treatments", icon: Stethoscope },
  { title: "Blogs", url: "/admin/blogs", icon: FileText },
  { title: "Gallery", url: "/admin/gallery", icon: ImageLucide },
  {
    title: "Before After Image",
    url: "/admin/before-after",
    icon: ArrowLeftRight,
  },
  { title: "Before After Video", url: "/admin/videos", icon: Video },

  { title: "Testimonials", url: "/admin/testimonials", icon: MessageSquare },
  { title: "FAQs", url: "/admin/faqs", icon: HelpCircle },
  { title: "SEO", url: "/admin/seo", icon: Search },
  { title: "Locations", url: "/admin/locations", icon: MapPin },
  { title: "Integrations", url: "/admin/integrations", icon: Code2 },
  { title: "Media", url: "/admin/media", icon: ImageIcon },
  { title: "Settings", url: "/admin/settings", icon: Settings },
  { title: "Audit Log", url: "/admin/audit-log", icon: ShieldAlert },
];

const AdminSidebar = ({ onSignOut }: { onSignOut: () => void }) => {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link to="/admin" className="flex items-center gap-2 px-2 py-2">
          <OptimizedImage src={logo} alt="Logo" className="h-8 shrink-0" />
          {!collapsed && (
            <span className="font-heading font-semibold text-sm truncate">
              Admin Panel
            </span>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          {!collapsed && <SidebarGroupLabel>Manage</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <NavLink
                      to={item.url}
                      end={item.url === "/admin"}
                      className="flex items-center gap-2"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                    >
                      <item.icon className="w-4 h-4 shrink-0" />
                      {!collapsed && (
                        <span className="truncate">{item.title}</span>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Website">
              <Link to="/" className="flex items-center gap-2">
                <Home className="w-4 h-4 shrink-0" />
                {!collapsed && <span>Website</span>}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={onSignOut}
              tooltip="Sign Out"
              className={cn(
                "text-destructive hover:bg-destructive/10 hover:text-destructive",
              )}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Sign Out</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

const AdminLayout = ({ children }: { children: ReactNode }) => {
  const { user, isAdmin, loading, signOut } = useAuth();

  if (loading)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-muted/30">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        <p className="text-sm text-muted-foreground">Loading admin panel...</p>
      </div>
    );
  if (!user || !isAdmin) return <Navigate to="/admin/login" replace />;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-muted/30 via-background to-accent/20">
        <AdminSidebar onSignOut={signOut} />

        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-lg border-b border-border/60 shadow-sm h-14 flex items-center gap-2 px-3 sm:px-5">
            <SidebarTrigger />
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-cyan-500 text-white flex items-center justify-center shadow-md text-xs font-bold">
                A
              </span>
              <span className="font-heading font-semibold text-sm">
                Admin Console
              </span>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Link
                to="/"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors px-2.5 py-1.5 rounded-md hover:bg-muted"
              >
                <Home className="w-3.5 h-3.5" /> Website
              </Link>
              <button
                onClick={signOut}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 transition-colors px-2.5 py-1.5 rounded-md"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          </header>

          <main className="flex-1 p-3 sm:p-5 lg:p-6 overflow-auto">
            <div className="max-w-7xl mx-auto">{children}</div>
          </main>

          <footer className="border-t border-border bg-card/50 backdrop-blur-sm py-3 px-4 text-center">
            <a
              href="https://technosters.com"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <span>Designed &amp; Developed By —</span>
              <span className="relative bg-gradient-to-r from-primary via-primary/90 to-primary/60 bg-clip-text text-transparent font-semibold tracking-wide">
                Technosters Technologies OPC Pvt. Ltd.
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-primary to-primary/40 group-hover:w-full transition-all duration-500 ease-out shadow-[0_0_8px_hsl(var(--primary)/0.6)]" />
              </span>
            </a>
          </footer>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AdminLayout;
