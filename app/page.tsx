import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Calendar, Sparkles, Target } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <Navbar />

      {/* Hero Section */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            GrowthPilot AI
          </h1>
          <p className="text-xl text-slate-600 mb-4">
            Your Autonomous AI Marketing Engine
          </p>
          <p className="text-lg text-slate-500 mb-8 max-w-2xl mx-auto">
            Replace your social media manager with AI-powered content creation, scheduling, and optimization.
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/onboarding">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Get Started
              </Button>
            </Link>
            <Link href="/calendar">
              <Button size="lg" variant="outline">
                View Planner
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center">
            <CardHeader>
              <TrendingUp className="mx-auto h-12 w-12 text-blue-600 mb-4" />
              <CardTitle>Business Intelligence</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                AI analyzes your business to create personalized growth strategies.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Calendar className="mx-auto h-12 w-12 text-green-600 mb-4" />
              <CardTitle>Weekly Planner</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Automated 7-day content calendars tailored to your audience.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Sparkles className="mx-auto h-12 w-12 text-purple-600 mb-4" />
              <CardTitle>AI Content Generator</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Generate captions, hashtags, and creative ideas instantly.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Target className="mx-auto h-12 w-12 text-orange-600 mb-4" />
              <CardTitle>Ad Optimization</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Optimize ad spend and maximize ROI with AI insights.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
