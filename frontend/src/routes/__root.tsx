import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LocaleProvider } from "@/context/LocaleContext";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { CompareProvider } from "@/context/CompareContext";
import { SkipLink } from "@/components/layout/SkipLink";
import { PreviewBanner } from "@/components/layout/PreviewBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Fragment+Mono&family=Hind+Siliguri:wght@400;500;600;700&family=Instrument+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@1&family=Inter:wght@400;500;600;700&display=swap";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#F2F3F0] px-4">
      <div className="max-w-md rounded-[22px] border border-[#DFE3E0] bg-white p-8 text-center">
        <p className="rr-mono text-[#08505E]">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-[#0E1B1E]">Page not found</h1>
        <p className="mt-2 text-sm text-[#4B585A]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-[12px] bg-[#08505E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B6F82]"
          >
            Go home (EN)
          </Link>
          <Link
            to="/bn"
            className="inline-flex items-center justify-center rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-4 py-2.5 text-sm font-semibold text-[#0E1B1E] hover:bg-white"
          >
            হোম (বাংলা)
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F2F3F0] px-4">
      <div className="max-w-md rounded-[22px] border border-[#DFE3E0] bg-white p-8 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-[#0E1B1E]">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-[#4B585A]">
          Something went wrong while rendering this view. You can try again or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-[12px] bg-[#08505E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B6F82]"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-4 py-2 text-sm font-semibold text-[#0E1B1E]"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "RR Lithium Battery — LiFePO4 Storage & Solar Systems | Khulna Division" },
      {
        name: "description",
        content:
          "LiFePO4 lithium battery packs, hybrid & on-grid solar inverters, Net Metering 2025 support, and engineering tools across Khulna Division.",
      },
      { property: "og:title", content: "RR Lithium Battery — Khulna Division" },
      {
        property: "og:description",
        content:
          "LiFePO4 battery storage, hybrid & on-grid solar systems across 6 districts in Khulna Division.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: GOOGLE_FONTS_URL },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();
  const isAdminRoute = location.pathname === "/admin" || location.pathname.startsWith("/admin/");

  return (
    <QueryClientProvider client={queryClient}>
      <LocaleProvider>
        <AuthProvider>
          <CartProvider>
            <CompareProvider>
              <SkipLink />
              <PreviewBanner />
              {!isAdminRoute && <Navbar />}
              <main id="main-content" className={isAdminRoute ? "min-h-screen" : "min-h-[70vh]"}>
                <Outlet />
              </main>
              {!isAdminRoute && <Footer />}
              <CartDrawer />
            </CompareProvider>
          </CartProvider>
        </AuthProvider>
      </LocaleProvider>
    </QueryClientProvider>
  );
}
