"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

interface Link {
  id: number;
  code: string;
  targetUrl: string;
  clicks: number;
  lastClicked: string | null;
  createdAt: string;
}

export default function Dashboard() {
  const [links, setLinks] = useState<Link[]>([]);
  const [targetUrl, setTargetUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    const fetchLinks = async () => {
      const res = await fetch("/api/links");
      const data = await res.json();
      setLinks(data);
    };
    fetchLinks();
  }, []);

  const handleDelete = async (code: string) => {
    if (!confirm("Are you sure you want to delete this link?")) return;

    await fetch(`/api/links/${code}`, {
      method: "DELETE",
    });

    const res = await fetch("/api/links");
    const data = await res.json();
    setLinks(data);
  };

  const handleCopy = async (code: string) => {
    const shortUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/${code}`;

    await navigator.clipboard.writeText(shortUrl);
    setCopiedCode(code);

    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const body = {
      targetUrl,
      customCode: customCode.trim() === "" ? null : customCode,
    };

    const res = await fetch("/api/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.error || "Something went wrong");
      setLoading(false);
      return;
    }

    setMessage("Link created successfully!");
    setTargetUrl("");
    setCustomCode("");

    const refresh = async () => {
      const res2 = await fetch("/api/links");
      const data2 = await res2.json();
      setLinks(data2);
    };

    await refresh();
    setLoading(false);
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1 className="dashboard-title">TinyLink Dashboard</h1>

        {/* CREATE LINK CARD */}
        <div className="card">
          <h2
            style={{
              marginBottom: "15px",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            Create New Link
          </h2>

          <form onSubmit={handleSubmit}>
            <label>Enter long URL</label>
            <input
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="https://example.com"
              required
            />

            <label>Custom code (optional)</label>
            <input
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
              placeholder="my-short-code"
            />

            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Link"}
            </button>
          </form>

          {message && (
            <p style={{ marginTop: "10px", color: "#16a34a", fontWeight: 500 }}>
              {message}
            </p>
          )}
        </div>

        {/* LINKS TABLE */}
        <div className="card">
          <h2
            style={{
              marginBottom: "10px",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            All Links
          </h2>

          <div className="table-box">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>URL</th>
                  <th>Clicks</th>
                  <th>Last Clicked</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {links.length === 0 && (
                  <tr>
                    <td colSpan={5}>No links yet.</td>
                  </tr>
                )}

                {links.map((link) => (
                  <tr key={link.code}>
                    <td>{link.code}</td>
                    <td className="wrap-break-word">{link.targetUrl}</td>
                    <td>{link.clicks}</td>
                    <td>
                      {link.lastClicked
                        ? new Date(link.lastClicked).toLocaleString()
                        : "—"}
                    </td>
                    <td>
                      <span
                        className="action-copy"
                        onClick={() => handleCopy(link.code)}
                      >
                        {copiedCode === link.code ? "Copied!" : "Copy"}
                      </span>

                      <span
                        className="action-delete"
                        onClick={() => handleDelete(link.code)}
                      >
                        Delete
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
