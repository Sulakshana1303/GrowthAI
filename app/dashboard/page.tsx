"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, DollarSign, Target, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export default function DashboardPage() {
  // Mock data - in a real app, this would come from an API
  const businessSummary = {
    name: "TechStart Solutions",
    industry: "SaaS",
    audience: "Small Business Owners",
    status: "Active Campaign",
  };

  const kpis = [
    {
      title: "CTR",
      value: "3.2%",
      change: "+0.8%",
      icon: TrendingUp,
      color: "text-green-600",
    },
    {
      title: "CPC",
      value: "$0.45",
      change: "-$0.12",
      icon: DollarSign,
      color: "text-blue-600",
    },
    {
      title: "ROAS",
      value: "4.1x",
      change: "+0.3x",
      icon: Target,
      color: "text-purple-600",
    },
    {
      title: "Engagement",
      value: "12.5%",
      change: "+2.1%",
      icon: Users,
      color: "text-orange-600",
    },
  ];

  const insights = [
    "Your tech audience responds best to educational content about productivity tools.",
    "Peak engagement times are Tuesday and Thursday mornings.",
    "Consider increasing budget for LinkedIn campaigns targeting decision-makers.",
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600">Monitor your AI-powered growth campaigns</p>
        </div>

        {/* Business Summary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Business Overview</CardTitle>
            <CardDescription>Your current campaign status and key metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">Business Name</p>
                <p className="text-lg font-semibold">{businessSummary.name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Industry</p>
                <p className="text-lg font-semibold">{businessSummary.industry}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Target Audience</p>
                <p className="text-lg font-semibold">{businessSummary.audience}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Status</p>
                <p className="text-lg font-semibold text-green-600">{businessSummary.status}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi) => (
            <Card key={kpi.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className={kpi.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                    {kpi.change}
                  </span>
                  {' '}from last week
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Insights */}
        <Card>
          <CardHeader>
            <CardTitle>AI Insights</CardTitle>
            <CardDescription>Personalized recommendations based on your performance data</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {insights.map((insight, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <p className="text-slate-700">{insight}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
