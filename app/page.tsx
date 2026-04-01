import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-8 text-slate-900">
      <main className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white/90 p-10 shadow-lg">
        <h1 className="text-4xl font-bold">GrowthPilot AI</h1>
        <p className="mt-3 text-lg text-slate-600">
          Autonomous social media growth platform MVP: onboard business, generate weekly content plan,
          create caption options, and mock performance insights.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/onboarding"
            className="rounded-xl border border-blue-500 bg-blue-50 px-6 py-5 text-center font-semibold text-blue-700 hover:bg-blue-100"
          >
            Business Onboarding
          </Link>
          <Link
            href="/dashboard"
            className="rounded-xl border border-green-500 bg-green-50 px-6 py-5 text-center font-semibold text-green-700 hover:bg-green-100"
          >
            Weekly Planner + Caption Generator
          </Link>
        </div>

        <section className="mt-10 rounded-xl bg-slate-100 p-5">
          <h2 className="text-2xl font-semibold">MVP Features Included</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
            <li>Business profile capture (URL, industry, audience, product/service)</li>
            <li>Automated 7-day social media content calendar</li>
            <li>AI-like caption variations with hashtags + CTA</li>
            <li>Lightweight performance dashboard mock (CTR/CPC/ROAS)</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
