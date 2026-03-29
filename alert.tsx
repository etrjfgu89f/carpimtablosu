import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { getToken } from "@/lib/auth";

// Pages
import Login from "@/pages/auth/login";
import Register from "@/pages/auth/register";
import Dashboard from "@/pages/dashboard";
import NewServer from "@/pages/servers/new";
import ServerDetail from "@/pages/servers/detail";
import AdminPanel from "@/pages/admin/index";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function ProtectedRoute({ component: Component, adminOnly = false }: { component: any, adminOnly?: boolean }) {
  const [location, setLocation] = useLocation();
  
  useEffect(() => {
    const token = getToken();
    if (!token) {
      setLocation("/auth/login");
    }
    // Deep admin role check would happen in the hook, but missing token is an immediate kick
  }, [location, setLocation]);

  // If we reach here, we tentatively have a token (or are redirecting). 
  // Let the component render; if /api/auth/me fails, auth hooks handle the rest.
  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/auth/login" component={Login} />
      <Route path="/auth/register" component={Register} />
      
      <Route path="/">
        {() => <ProtectedRoute component={Dashboard} />}
      </Route>
      <Route path="/servers/new">
        {() => <ProtectedRoute component={NewServer} />}
      </Route>
      <Route path="/servers/:id">
        {() => <ProtectedRoute component={ServerDetail} />}
      </Route>
      <Route path="/admin">
        {() => <ProtectedRoute component={AdminPanel} adminOnly={true} />}
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    // Enforce dark mode by default
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
