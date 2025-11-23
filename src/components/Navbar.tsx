"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header
      style={{
        width: "100%",
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        padding: "12px 30px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 50,
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      }}
    >
      {/* Logo */}
      <div
        style={{
          fontSize: "22px",
          fontWeight: 700,
          color: "#ee6123",
          letterSpacing: "-0.5px",
        }}
      >
        TinyLink
      </div>

      {/* Create Link Button (Next.js Link) */}
      <Link
        href="/"
        style={{
          background: "#ee6123",
          padding: "8px 16px",
          color: "white",
          borderRadius: "8px",
          fontSize: "15px",
          fontWeight: 500,
          textDecoration: "none",
        }}
      >
        + Create Link
      </Link>
    </header>
  );
}

