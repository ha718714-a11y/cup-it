import { Switch, Route, Router as WouterRouter, useLocation, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { useGetMe } from "@workspace/api-client-react";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";

// Admin
import AdminLayout from "@/components/admin/AdminLayout";
import Login from "@/pages/admin/Login";
import Dashboard from "@/pages/admin/Dashboard";
import MenuItems from "@/pages/admin/MenuItems";
import Categories from "@/pages/admin/Categories";
import Quotes from "@/pages/admin/Quotes";
import QrCodes from "@/pages/admin/QrCodes";

// Public
import MenuPage from "@/pages/public/MenuPage";

const queryClient = new QueryClient();

function ProtectedRoute({ component: Component, ...rest }: any) {
  const { data: user, isLoading, error } = useGetMe({ query: { retry: false } });
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && error) {
      setLocation("/admin/login");
    }
  }, [isLoading, error, setLocation]);

  if (isLoading) {
    return <div className="h-screen w-full flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  if (error || !user) {
    return null;
  }

  return <Component {...rest} />;
}

function AdminRouter() {
  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin" component={Dashboard} />
        <Route path="/admin/menu-items" component={MenuItems} />
        <Route path="/admin/categories" component={Categories} />
        <Route path="/admin/quotes" component={Quotes} />
        <Route path="/admin/qr-codes" component={QrCodes} />
        <Route component={NotFound} />
      </Switch>
    </AdminLayout>
  );
}

function AppContent() {
  return (
    <Switch>
      <Route path="/" component={() => <Redirect to="/admin/login" />} />
      <Route path="/menu/:slug" component={MenuPage} />
      <Route path="/admin/login" component={Login} />
      <Route path="/admin/*" component={() => <ProtectedRoute component={AdminRouter} />} />
      <Route path="/admin" component={() => <ProtectedRoute component={AdminRouter} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppContent />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
