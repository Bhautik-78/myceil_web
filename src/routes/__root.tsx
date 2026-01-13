import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { StoreProvider } from "@/store/provider";
import { Toaster } from "@/components/ui/sonner"
import "@/styles/globals.css";
import NotFound from '@/app/not-found';
import { useEffect } from 'react';

export const Route = createRootRoute({
  component: () => {
    useEffect(() => {
        document.title = "ZenOps";
    }, []);

    return (
        <StoreProvider>
            <Outlet />
            <Toaster richColors />
            <TanStackRouterDevtools />
        </StoreProvider>
    );
  },
  notFoundComponent: NotFound,
})
