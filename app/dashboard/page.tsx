"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type CampaignInputs = {
  businessName: string;
  productDescription: string;
  tone: string;
  primaryGoal: string;
};

const defaultInputs: CampaignInputs = {
  businessName: "",
  productDescription: "",
  tone: "Friendly and upbeat",
  primaryGoal: "Brand awareness",
};

function buildCaptionVariations(inputs: CampaignInputs) {
  if (!inputs.productDescription.trim()) return [];

  const fluid = [
    `Discover how ${inputs.businessName || "your brand"} can change your day: ${inputs.productDescription}. #MadeForYou #${inputs.primaryGoal.replace(/\s+/g, "")}`,
    `${inputs.businessName || "A smart choice"}: ${inputs.productDescription} — perfect for ${inputs.primaryGoal.toLowerCase()}. #GrowthPilot #AIContent`,
    `Boost impact with ${inputs.productDescription} from ${inputs.businessName || "us"}. ${inputs.tone}. #SocialMedia #Marketing`,
  ];

  return fluid;
}

function buildWeeklyPlan(inputs: CampaignInputs) {
  const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  if (!inputs.productDescription.trim()) return [];

  return weekdays.map((day, idx) => ({
    day,
    theme: ["Product Highlight", "User Story", "Behind The Scenes", "How-to", "Offer", "FAQ", "Recap"][idx],
    prompt: `${inputs.businessName || "Business"} ${inputs.primaryGoal} post: ${inputs.productDescription}`,
    proposal: `Post idea: ${inputs.productDescription.slice(0, 55)}... with CTA to your website`,
  }));
}

export default function DashboardPage() {
  const [inputs, setInputs] = useState<CampaignInputs>(defaultInputs);
  const [showResults, setShowResults] = useState(false);

  const captions = useMemo(() => buildCaptionVariations(inputs), [inputs]);
  const weeklyPlan = useMemo(() => buildWeeklyPlan(inputs), [inputs]);

  const metrics = useMemo(() => {
    if (!showResults) return null;
    const base = 2 + Math.min(4, inputs.productDescription.length / 30);
    return {
      ctr: (base + 0.5).toFixed(1) + "%",
      cpc: (0.28 + Math.max(0, 1 - inputs.productDescription.length / 120) * 0.4).toFixed(2),
      roas: (3 + Math.min(2, inputs.productDescription.length / 80)).toFixed(1),
    };
  }, [inputs, showResults]);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow-lg">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Weekly Growth Planner</h1>
          <Link href="/">Home</Link>
        </div>

        <p className="mt-2 text-slate-600">
          Generate weekly posts, caption variants, and an instant performance snapshot.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold">Business Name</span>
              <input
                onChange={(e) => setInputs((s) => ({ ...s, businessName: e.target.value }))}
                value={inputs.businessName}
                className="mt-1 w-full rounded border px-3 py-2"
                placeholder="Blossom Bakes"
                required
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Primary Goal</span>
              <select
                value={inputs.primaryGoal}
                onChange={(e) => setInputs((s) => ({ ...s, primaryGoal: e.target.value }))}
                className="mt-1 w-full rounded border px-3 py-2"
              >
                <option>Brand awareness</option>
                <option>Lead generation</option>
                <option>Website traffic</option>
                <option>Product launches</option>
              </select>
            </label>
          </div>

          <label className="block">
            <span className="text-sm font-semibold">Product / Service Description</span>
            <textarea
              value={inputs.productDescription}
              onChange={(e) => setInputs((s) => ({ ...s, productDescription: e.target.value }))}
              className="mt-1 w-full rounded border px-3 py-2"
              rows={4}
              placeholder="Describe what you want to promote and with what tone..."
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold">Tone</span>
            <input
              value={inputs.tone}
              onChange={(e) => setInputs((s) => ({ ...s, tone: e.target.value }))}
              className="mt-1 w-full rounded border px-3 py-2"
              placeholder="Friendly and upbeat"
            />
          </label>

          <button
            type="submit"
            className="rounded bg-gradient-to-r from-green-500 to-emerald-500 px-5 py-2 text-white hover:from-green-600 hover:to-emerald-600"
          >
            Create Plan & Captions
          </button>
        </form>

        {showResults && (
          <div className="mt-8 space-y-6">
            <section className="rounded border border-slate-200 bg-slate-50 p-4">
              <h2 className="text-xl font-semibold">7-day Content Calendar</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {weeklyPlan.map((item) => (
                  <div key={item.day} className="rounded border border-slate-200 p-3">
                    <p className="text-md font-semibold">{item.day}</p>
                    <p className="text-sm text-slate-600">{item.theme}</p>
                    <p className="mt-1 text-sm text-slate-700">{item.proposal}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded border border-slate-200 bg-slate-50 p-4">
              <h2 className="text-xl font-semibold">Caption Variations</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-700">
                {captions.map((c, idx) => (
                  <li key={idx} className="rounded border border-dashed border-slate-300 p-3">
                    {c}
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded border border-slate-200 bg-slate-50 p-4">
              <h2 className="text-xl font-semibold">Mock Performance Dashboard</h2>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded bg-white p-3 shadow-sm">
                  <p className="text-sm text-slate-500">CTR</p>
                  <p className="text-2xl font-bold text-indigo-600">{metrics?.ctr ?? "--"}</p>
                </div>
                <div className="rounded bg-white p-3 shadow-sm">
                  <p className="text-sm text-slate-500">CPC</p>
                  <p className="text-2xl font-bold text-emerald-600">${metrics?.cpc ?? "--"}</p>
                </div>
                <div className="rounded bg-white p-3 shadow-sm">
                  <p className="text-sm text-slate-500">ROAS</p>
                  <p className="text-2xl font-bold text-amber-600">{metrics?.roas ?? "--"}x</p>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
