import Link from "next/link";


type TechItem = {
  name: string;
  description: string;
  href: string;
  badge?: string;
};

const core: TechItem[] = [
  {
    name: "tRPC",
    description:
      "End-to-end typesafe API. Your routers live in src/server/routers/.",
    href: "https://trpc.io/docs",
    badge: "v11",
  },
  {
    name: "Tanstack Query",
    description:
      "Server prefetch is wired in src/lib/trpc/server.ts. Use HydrateClient in page.tsx.",
    href: "https://tanstack.com/query/latest",
    badge: "v5",
  },
  {
    name: "Tailwind CSS",
    description: "v4 with CSS variables. shadcn tokens are in globals.css.",
    href: "https://tailwindcss.com/docs",
    badge: "v4",
  },
  {
    name: "shadcn/ui",
    description:
      "Run npx shadcn@latest add button to add your first component.",
    href: "https://ui.shadcn.com/docs",
  },
];

const nextSteps = [
  {
    step: "01",
    title: "Set up your environment",
    body: "Copy .env.example to .env.local and fill in your values.",
    code: "cp .env.example .env.local",
  },
  {
    step: "02",
    title: "Push your schema",
    body: "Run the database push command to sync your Prisma schema.",
    code: "pnpm db:push",
  },
  {
    step: "03",
    title: "Add your first route",
    body: "Open src/server/routers/index.ts and add a procedure.",
    code: "src/server/routers/index.ts",
  },
  {
    step: "04",
    title: "Delete this page",
    body: "Replace this file with your actual home page when you're ready.",
    code: "src/app/page.tsx",
  },
];

const Home = async () => {
  return (
    <main className="min-h-screen bg-[#060608] text-[#e8e8f0] font-sans">
      {/* Dot grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Top glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "600px",
          height: "300px",
          background:
            "radial-gradient(ellipse, rgba(0,212,168,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 text-[#00d4a8] text-xs font-mono bg-[rgba(0,212,168,0.1)] border border-[rgba(0,212,168,0.2)] rounded-full px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00d4a8] animate-pulse" />
            create-codewave-app — scaffold complete
          </div>

          <h1
            className="text-5xl font-extrabold tracking-tight text-white mb-4"
            style={{
              fontFamily: "'Syne', sans-serif",
              letterSpacing: "-0.03em",
            }}
          >
            Your stack is <span className="text-[#00d4a8]">ready.</span>
          </h1>
          <p className="text-[#6b6b80] text-base leading-relaxed max-w-xl mb-8">
            Everything is wired up. tRPC, Tanstack Query, Tailwind, and shadcn
            are all configured. Better Auth is ready to go. Here&apos;s what you
            have and what to do next.
          </p>

          {/* Auth quick links */}
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2 bg-[#00d4a8] text-[#060608] text-sm font-semibold font-mono px-5 py-2.5 rounded-lg hover:opacity-85 transition-opacity"
            >
              Sign in ↗
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 border border-[rgba(255,255,255,0.12)] text-[#e8e8f0] text-sm font-mono px-5 py-2.5 rounded-lg hover:border-[rgba(255,255,255,0.22)] hover:bg-[rgba(255,255,255,0.04)] transition-all"
            >
              Create account ↗
            </Link>
            <span className="text-[#3a3a50] text-xs font-mono ml-1 hidden sm:inline">
              — auth pages are ready
            </span>
          </div>
        </div>

        {/* Next steps */}
        <div className="mb-16">
          <p className="text-xs font-mono text-[#6b6b80] tracking-widest uppercase mb-6">
            Next steps
          </p>

          <div className="space-y-3">
            {nextSteps.map((item) => (
              <div
                key={item.step}
                className="flex gap-5 p-5 rounded-xl border border-[rgba(255,255,255,0.07)] bg-[#0e0e12] hover:border-[rgba(255,255,255,0.12)] transition-colors"
              >
                <span className="text-xs font-mono text-[#00d4a8] mt-0.5 shrink-0">
                  {item.step}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white mb-1">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#6b6b80] mb-2 leading-relaxed">
                    {item.body}
                  </p>
                  <code className="text-xs font-mono text-[#00d4a8] bg-[rgba(0,212,168,0.08)] border border-[rgba(0,212,168,0.15)] rounded px-2.5 py-1 inline-block">
                    {item.code}
                  </code>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core stack */}
        <div className="mb-16">
          <p className="text-xs font-mono text-[#6b6b80] tracking-widest uppercase mb-6">
            What&apos;s wired up
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {core.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-5 rounded-xl border border-[rgba(255,255,255,0.07)] bg-[#0e0e12] hover:border-[rgba(0,212,168,0.25)] hover:bg-[rgba(0,212,168,0.04)] transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-semibold text-white group-hover:text-[#00d4a8] transition-colors">
                    {item.name}
                  </span>
                  {item.badge && (
                    <span className="text-[10px] font-mono text-[#00d4a8] bg-[rgba(0,212,168,0.1)] border border-[rgba(0,212,168,0.2)] rounded px-1.5 py-0.5">
                      {item.badge}
                    </span>
                  )}
                  <span className="ml-auto text-[#3a3a50] group-hover:text-[#00d4a8] transition-colors text-xs">
                    ↗
                  </span>
                </div>
                <p className="text-xs text-[#6b6b80] leading-relaxed">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Code example */}
        <div className="mb-16">
          <p className="text-xs font-mono text-[#6b6b80] tracking-widest uppercase mb-6">
            Quick example — prefetch pattern
          </p>

          <div className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-[#0a0a0f] overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(255,255,255,0.07)] bg-[#0e0e12]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              <span className="ml-auto text-[10px] font-mono text-[#3a3a50]">
                src/app/dashboard/page.tsx
              </span>
            </div>
            <pre className="p-6 text-xs font-mono leading-relaxed overflow-x-auto">
              <code>
                <span className="text-[#6b6b80]">
                  {"// Server Component — data fetched before client loads\n"}
                </span>
                <span className="text-[#c792ea]">{"import"}</span>
                <span className="text-[#e8e8f0]">{" { Suspense } "}</span>
                <span className="text-[#c792ea]">{"from"}</span>
                <span className="text-[#c3e88d]">{' "react";\n\n'}</span>
                <span className="text-[#c792ea]">{"import"}</span>
                <span className="text-[#e8e8f0]">
                  {" { HydrateClient, trpc, prefetch } "}
                </span>
                <span className="text-[#c792ea]">{"from"}</span>
                <span className="text-[#c3e88d]">
                  {' "@/trpc/server";\n\n'}
                </span>
                <span className="text-[#c792ea]">
                  {"export default async function"}
                </span>
                <span className="text-[#82aaff]">{" Dashboard"}</span>
                <span className="text-[#e8e8f0]">{"() {\n"}</span>
                <span className="text-[#6b6b80]">
                  {"  // Prefetch on server — no loading state on client\n"}
                </span>
                <span className="text-[#e8e8f0]">{"  "}</span>
                <span className="text-[#c792ea]">{"prefetch("}</span>
                <span className="text-[#e8e8f0]">{"trpc.posts.list."}</span>
                <span className="text-[#00d4a8]">{"queryOptions"}</span>
                <span className="text-[#e8e8f0]">{"();\n"}</span>
                <span className="text-[#e8e8f0]">{"  "}</span>
                <span className="text-[#c792ea]">{"return"}</span>
                <span className="text-[#e8e8f0]">{" (\n\t<"}</span>
                <span className="text-[#00d4a8]">{"HydrateClient"}</span>
                <span className="text-[#e8e8f0]">{">\n\t\t"}</span>
                <span className="text-[#e8e8f0]">{"<"}</span>
                <span className="text-[#00d4a8]">{"Suspense"}</span>
                <span className="text-[#e8e8f0]">{">\n\t\t\t"}</span>
                <span className="text-[#e8e8f0]">{"<"}</span>
                <span className="text-[#82aaff]">{"PostList"}</span>
                <span className="text-[#e8e8f0]">{" />\n\t\t</"}</span>
                <span className="text-[#00d4a8]">{"Suspense"}</span>
                <span className="text-[#e8e8f0]">{">\n\t}"}</span>
                <span className="text-[#00d4a8]">{"HydrateClient"}</span>
                <span className="text-[#e8e8f0]">{">\n  );\n}"}</span>
              </code>
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-8 border-t border-[rgba(255,255,255,0.07)]">
          <p className="text-xs font-mono text-[#3a3a50]">
            Scaffolded by{" "}
            <span className="text-[#6b6b80]">create-codewave-app</span>
            {" · "}
            <span className="text-[#00d4a8]">Built with ❤️ in Ghana</span>
          </p>
          <a
            href="https://github.com/codewave-asante/create-codewave-app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-[#3a3a50] hover:text-[#6b6b80] transition-colors"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </main>
  );
};

export default Home;
