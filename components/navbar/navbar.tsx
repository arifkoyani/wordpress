"use client";

import Link from "next/link";
import Image from "next/image";
import { LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <nav
      className="w-full flex items-center justify-between px-6 sticky top-0 z-50"
      style={{
        backgroundColor: "rgba(29,35,39,0.85)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        height: "64px",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center shrink-0">
        <Image
          src="https://uconnect.pk/wp-content/uploads/2021/10/uConnect-logo.png"
          alt="uConnect Logo"
          width={140}
          height={38}
          style={{ objectFit: "contain", filter: "brightness(0) invert(1)" }}
          unoptimized
        />
      </Link>

      {/* Logout */}
      <button
        onClick={logout}
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
        style={{ color: "rgba(255,255,255,0.5)" }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(33,113,177,0.15)";
          e.currentTarget.style.color = "#4f9fd4";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
          e.currentTarget.style.color = "rgba(255,255,255,0.5)";
        }}
      >
        <LogOut size={15} />
        <span>Logout</span>
      </button>
    </nav>
  );
}
