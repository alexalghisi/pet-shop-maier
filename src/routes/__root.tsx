import { AutoAds } from "@/components/auto-ads";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { WhatsAppFloat } from "@/components/site";
import appCss from "../styles.css?url";
import { afterLoadIdle, loadScriptOnce } from "@/lib/idle";
import { isAdProductionHost } from "@/lib/ad-host";

const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Nunito:wght@700;800&family=Karla:wght@400;600&display=swap";
const ADSENSE_SRC =
  "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4079300108937036";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      {/* React hoists these into <head>: the 404 has its own title and stays out of the index. */}
      <title>Pagina nu a fost găsită | PET SHOP MAIER</title>
      <meta name="robots" content="noindex, follow" />
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Pagina nu a fost găsită</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Pagina căutată nu există sau a fost mutată.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Mergi la pagina principală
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
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Mergi la pagina principală
          </a>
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
      { name: "google-site-verification", content: "J6PO1ANhdfpVbVYkua2TKpOOO-f6RiGRefyw0AbgxXg" },
      { property: "og:site_name", content: "PET SHOP MAIER" },
      { name: "google-adsense-account", content: "ca-pub-4079300108937036" },
      { name: "theme-color", content: "#1f5f3a" },
      { name: "format-detection", content: "telephone=yes" },
    ],
    scripts: [
      {
        children: `(function(){var l=document.createElement("link");l.rel="stylesheet";l.href=${JSON.stringify(FONTS_HREF)};document.head.appendChild(l);})();`,
      },
      {
        children:
          "window.adsbygoogle = window.adsbygoogle || []; window.adsbygoogle.pauseAdRequests = 1; window.petshopAdHydrationGuard = new MutationObserver(function(records) { records.forEach(function(record) { record.addedNodes.forEach(function(node) { if (node.nodeType === 1 && node.matches('ins.adsbygoogle-noablate')) node.remove(); }); }); }); window.petshopAdHydrationGuard.observe(document.documentElement, {childList:true, subtree:true});",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      // Fonts are fetched early but applied without blocking the first paint (display=swap).
      { rel: "preload", as: "style", href: FONTS_HREF },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ro">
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
  useEffect(() => {
    const adWindow = window as Window & {
      adsbygoogle?: { pauseAdRequests: number };
      petshopAdHydrationGuard?: MutationObserver;
    };
    const timer = window.setTimeout(() => {
      adWindow.petshopAdHydrationGuard?.disconnect();
      if (adWindow.adsbygoogle) adWindow.adsbygoogle.pauseAdRequests = 0;
    }, 1000);
    // AdSense is loaded only after the page is interactive (window load + idle).
    const cancelAds = afterLoadIdle(() => {
      if (isAdProductionHost())
        loadScriptOnce("adsbygoogle-js", ADSENSE_SRC, { crossorigin: "anonymous" });
    });
    return () => {
      window.clearTimeout(timer);
      cancelAds();
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <AutoAds />
      <WhatsAppFloat />
    </QueryClientProvider>
  );
}
