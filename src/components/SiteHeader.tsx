"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/#services" },
    { label: "Pipeline", href: "/#pipeline" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="border-b border-[#e6dfd5] bg-[#faf7f2]/95 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="w-10 h-10 rounded-2xl bg-white border border-[#e6dfd5] flex items-center justify-center shadow-cozy-sm group-hover:scale-105 transition-transform duration-150 select-none overflow-hidden">
              <Image
                src="/logo.png"
                alt="Polyport Studio Logo"
                width={42}
                height={42}
                className="rounded-xl object-cover"
              />
            </span>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-[#262220] block leading-none">
                Polyport
              </span>
              <span className="text-[10px] block font-medium text-[#7b716a] tracking-wide mt-0.5">
                3D Game Asset Studio
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-xs font-semibold">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/projects"
                    ? pathname.startsWith("/projects")
                    : false;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-xl transition-all duration-150 ${
                    isActive
                      ? "bg-white text-[#262220] border border-[#e6dfd5] shadow-cozy-sm"
                      : "text-[#6e655f] hover:text-[#262220] hover:bg-white/60 border border-transparent"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-[#4f4843] border border-[#e6dfd5] shadow-cozy-sm">
            <span className="w-2 h-2 rounded-full bg-[#5f9670]" />
            Unity &amp; Unreal Ready
          </span>
          <Link
            href="/#contact"
            className="hidden sm:inline-flex px-4 py-2 rounded-xl text-xs font-bold bg-[#d96b52] hover:bg-[#c85c44] text-white shadow-cozy-sm hover:-translate-y-0.5 transition-all duration-150"
          >
            Start a Project
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-xl border border-[#e6dfd5] bg-white text-[#262220] shadow-cozy-sm cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#e6dfd5] bg-[#faf7f2] px-6 py-4 space-y-1.5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3.5 py-2 rounded-xl text-sm font-semibold text-[#262220] hover:bg-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setMobileOpen(false)}
            className="block text-center px-4 py-2.5 rounded-xl text-xs font-bold bg-[#d96b52] text-white shadow-cozy-sm mt-2"
          >
            Start a Project
          </Link>
        </div>
      )}
    </header>
  );
}
