import { AppSidebar } from "@/components/app-sidebar";
import { NavActions } from "@/components/nav-actions";
import { SiteHeader } from "@/components/site-header";
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <main className="h-full"><SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <SiteHeader />
      {children}
    </SidebarInset>
  </SidebarProvider></main>
}