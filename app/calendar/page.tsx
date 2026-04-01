import Link from "next/link";

export default function CalendarPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-lg">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Calendar</h1>
          <Link href="/">Home</Link>
        </div>
        <p className="mt-3 text-slate-600">This is a placeholder calendar module for your app routes.</p>
      </div>
    </div>
  );
}
