import { EMasterPlan } from "@/components/EMasterPlan";

// Server Component. It renders the client `EMasterPlan` wrapper, which in turn
// lazy-loads the Leaflet map with `ssr: false`.
export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-5 p-4 md:p-8">
      <EMasterPlan />

      <footer className="text-xs text-slate-400">
        Demo build for the Peng Huoth dev team. The lot polygons are anchored to
        the sample render; in production the plot geometry comes from the
        client&rsquo;s CAD/survey (or an admin tracing tool) and lives in
        Strapi&rsquo;s <code className="rounded bg-slate-100 px-1 py-0.5">plot</code>{" "}
        collection. Point{" "}
        <code className="rounded bg-slate-100 px-1 py-0.5">NEXT_PUBLIC_STRAPI_URL</code>{" "}
        at the live Strapi service to swap the mock for real data.
      </footer>
    </main>
  );
}
