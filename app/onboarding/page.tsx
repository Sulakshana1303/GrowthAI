"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type BusinessInputs = {
  website: string;
  name: string;
  industry: string;
  audience: string;
  offerings: string;
};

const defaultInputs: BusinessInputs = {
  website: "",
  name: "",
  industry: "",
  audience: "",
  offerings: "",
};

export default function OnboardingPage() {
  const [inputs, setInputs] = useState<BusinessInputs>(defaultInputs);
  const [confirmed, setConfirmed] = useState(false);

  const profile = useMemo(() => {
    if (!confirmed) return null;

    const tone = `Growth-ready ${inputs.industry} business targeting ${inputs.audience}.`;
    return {
      headline: `${inputs.name} - AI Growth Profile`,
      summary: `Website: ${inputs.website || "(not provided)"}. ${tone} Core product: ${inputs.offerings}`,
      recommendedStrategy: `Focus on 3 weekly content pillars: brand story, top features, customer outcomes. Post 1x/day using caption engine and evergreen reposting.`,
    };
  }, [confirmed, inputs]);

  const handleInput = (field: keyof BusinessInputs, value: string) => {
    setConfirmed(false);
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-3xl bg-white p-8 shadow-lg rounded-xl">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Business Onboarding</h1>
          <Link href="/">Back home</Link>
        </div>

        <p className="mt-2 text-slate-600">Enter key business details for intelligent plan generation.</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setConfirmed(true);
          }}
          className="mt-6 space-y-4"
        >
          <label className="block">
            <span className="text-sm font-semibold">Business Name</span>
            <input
              type="text"
              value={inputs.name}
              onChange={(e) => handleInput("name", e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
              placeholder="e.g., Blossom Bakes"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold">Website URL</span>
            <input
              type="url"
              value={inputs.website}
              onChange={(e) => handleInput("website", e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
              placeholder="https://yourbusiness.com"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold">Industry / Category</span>
            <input
              type="text"
              value={inputs.industry}
              onChange={(e) => handleInput("industry", e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
              placeholder="e.g., F&B, SaaS, Fashion"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold">Target Audience</span>
            <input
              type="text"
              value={inputs.audience}
              onChange={(e) => handleInput("audience", e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
              placeholder="e.g., young professionals, students"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold">Products / Services</span>
            <textarea
              value={inputs.offerings}
              onChange={(e) => handleInput("offerings", e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
              placeholder="Describe key offerings"
              rows={3}
              required
            />
          </label>

          <button
            type="submit"
            className="rounded bg-gradient-to-r from-indigo-500 to-sky-500 px-6 py-2 text-white hover:from-indigo-600 hover:to-sky-600"
          >
            Generate Business Profile
          </button>
        </form>

        {profile && (
          <section className="mt-8 rounded border border-slate-200 bg-slate-50 p-4">
            <h2 className="text-xl font-semibold">AI-generated Business Profile</h2>
            <p className="mt-2 font-semibold text-slate-700">{profile.headline}</p>
            <p className="mt-1 text-slate-600">{profile.summary}</p>
            <p className="mt-3 text-slate-600">{profile.recommendedStrategy}</p>
            <div className="mt-4 flex gap-2">
              <Link
                href="/dashboard"
                className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
              >
                Continue to Dashboard
              </Link>
              <button
                onClick={() => {
                  setConfirmed(false);
                }}
                className="rounded border border-slate-300 px-4 py-2 hover:bg-slate-100"
              >
                Edit Inputs
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
