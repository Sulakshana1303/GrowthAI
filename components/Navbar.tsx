import Link from "next/link";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  showBack?: boolean;
  backHref?: string;
  backLabel?: string;
}

export function Navbar({ showBack = false, backHref = "/", backLabel = "Home" }: NavbarProps) {
  return (
    <nav className="border-b bg-white/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            {showBack && (
              <Link href={backHref} className="flex items-center space-x-2 mr-4">
                <span className="text-sm text-slate-600 hover:text-slate-900">{backLabel}</span>
              </Link>
            )}
            <Link href="/" className="text-2xl font-bold text-slate-900">
              GrowthPilot AI
            </Link>
          </div>
          <div className="flex space-x-4">
            <Link href="/onboarding">
              <Button variant="outline" size="sm">Get Started</Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">Dashboard</Button>
            </Link>
            <Link href="/calendar">
              <Button variant="outline" size="sm">Calendar</Button>
            </Link>
            <Link href="/insights">
              <Button variant="outline" size="sm">Insights</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}