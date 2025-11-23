"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface LinkData {
  id: number;
  code: string;
  targetUrl: string;
  clicks: number;
  lastClicked: string | null;
  createdAt: string;
}

export default function StatsPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const [data, setData] = useState<LinkData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        const { code } = await params;

        const res = await fetch(`/api/links/${code}`);
        const json = await res.json();

        if (!res.ok) {
          setError(json.error || "Not found");
          return;
        }

        setData(json);
      } catch {
        setError("Failed to load stats");
      }
    };

    loadStats();
  }, [params]);

  if (error) {
    return (
      <div className="p-6 max-w-xl mx-auto">
        <Link href="/" className="text-blue-600 underline">
          ← Back
        </Link>
        <h1 className="text-2xl font-bold text-red-500 mt-4">{error}</h1>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-6 max-w-xl mx-auto">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <Link href="/" className="text-blue-600 underline">
        ← Back to Dashboard
      </Link>

      <h1 className="text-3xl font-bold mt-4 mb-6">
        Stats for &quot;{data.code}&quot;
      </h1>

      <div className="border rounded-lg p-4 bg-white shadow space-y-3">
        <p>
          <strong>Short Code:</strong> {data.code}
        </p>

        <p>
          <strong>Original URL:</strong>
          <br />
          <a
            href={data.targetUrl}
            target="_blank"
            className="text-blue-600 underline wrap-break-word"
          >
            {data.targetUrl}
          </a>
        </p>

        <p>
          <strong>Total Clicks:</strong> {data.clicks}
        </p>

        <p>
          <strong>Last Clicked:</strong>{" "}
          {data.lastClicked
            ? new Date(data.lastClicked).toLocaleString()
            : "Never"}
        </p>

        <p>
          <strong>Created At:</strong>{" "}
          {new Date(data.createdAt).toLocaleString()}
        </p>
      </div>
    </div>
  );
}

