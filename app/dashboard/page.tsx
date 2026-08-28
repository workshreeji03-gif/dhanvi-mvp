"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Business = {
  name: string;
  industry: string | null;
};

export default function DashboardPage() {
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBusiness() {
      const supabase = createClient();

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("business_members")
        .select(
          `
          business_id,
          businesses (
            name,
            industry
          )
        `
        )
        .eq("user_id", user.id)
        .single();

      if (error) {
        console.error("Error loading business:", error);
        setLoading(false);
        return;
      }

      const businessData = Array.isArray(data?.businesses)
        ? data.businesses[0]
        : data?.businesses;

      setBusiness(businessData ?? null);
      setLoading(false);
    }

    loadBusiness();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-zinc-400">Loading your workspace...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-zinc-400 text-sm mb-2">Good morning 👋</p>

          <h1 className="text-3xl font-semibold">
            Welcome to Dhanvi.
          </h1>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 mb-6">
          <p className="text-sm text-zinc-500 mb-6">
            Your business
          </p>

          <h2 className="text-2xl font-semibold mb-6">
            {business?.name || "Your business"}
          </h2>

          <div>
            <p className="text-sm text-zinc-500 mb-1">
              Industry
            </p>

            <p className="text-zinc-200">
              {business?.industry || "Not specified"}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <h2 className="text-xl font-semibold mb-2">
            Your financial workspace is ready.
          </h2>

          <p className="text-zinc-400 mb-6">
            Start by adding your first transaction. Your financial
            insights will appear here as you build your records.
          </p>

          <button
            className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-black hover:bg-zinc-200 transition"
          >
            Add your first transaction
          </button>
        </div>
      </div>
    </main>
  );
}