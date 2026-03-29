import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useAuthActions, useCurrentUser } from "@/hooks/use-auth";
import { Server, Users, ServerIcon, LogOut, Loader2, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const { data: user, isLoading } = useCurrentUser();
  const { logout } = useAuthActions();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const navItems = [
    { label: "My Servers", href: "/", icon: Server },
  ];

  if (user?.role === "admin") {
    navItems.push({ label: "Admin Panel", href: "/admin", icon: Users });
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
          <ServerIcon className="w-5 h-5 text-primary" />
        </div>
        <span className="text-xl font-display font-bold text-sidebar-foreground">LexorPanel</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={`
              flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
              ${isActive 
                ? 'bg-primary/10 text-primary font-medium border border-primary/20 shadow-sm shadow-primary/5' 
                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'}
            `}>
              <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-sidebar-border/50">
        <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-sidebar-accent/50 border border-sidebar-border">
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-medium text-sidebar-foreground truncate">{user?.username}</span>
            <span className="text-xs text-sidebar-foreground/50 truncate">{user?.email}</span>
          </div>
          <Button variant="ghost" size="icon" onClick={logout} className="text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10 shrink-0">
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row font-sans">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-border bg-sidebar">
        <div className="flex items-center gap-2">
          <ServerIcon className="w-6 h-6 text-primary" />
          <span className="text-lg font-display font-bold text-sidebar-foreground">LexorPanel</span>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 bg-sidebar border-sidebar-border">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:block w-72 h-screen sticky top-0 shrink-0">
        <SidebarContent />
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto min-h-[calc(100vh-73px)] md:min-h-screen">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
