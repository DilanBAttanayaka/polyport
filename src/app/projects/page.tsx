"use client";

import Link from "next/link";
import { ArrowRight, Box } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ASSET_LIST } from "@/data/chibi-japan";

export default function ProjectsPage() {
  const chibiCounts = {
    total: ASSET_LIST.length,
    characters: ASSET_LIST.filter((a) => a.category === "characters").length,
    buildings: ASSET_LIST.filter((a) => a.category === "buildings").length,
    blocks: ASSET_LIST.filter((a) => a.category === "blocks").length,
    propsAndTrees: ASSET_LIST.filter(
      (a) => a.category === "props" || a.category === "trees",
    ).length,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#262220] font-sans selection:bg-[#d96b52]/15 selection:text-[#d96b52]">
      <SiteHeader />

      <main className="max-w-7xl mx-auto w-full px-6 py-12 flex-1 space-y-12">
        {/* Page Header */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#e6dfd5] pb-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-[#d96b52] border border-[#e6dfd5] shadow-cozy-sm">
              <Box className="w-3.5 h-3.5" />
              Polyport Asset Catalog
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#262220]">
              Studio Projects &amp; 3D Packs
            </h1>
            <p className="text-sm sm:text-base text-[#6e655f] font-medium leading-relaxed">
              Every Polyport package ships as a complete, engine-ready pack with
              clean topology, single-atlas UVs, and tested rigs.
            </p>
          </div>
        </section>

        {/* Projects List */}
        <section className="space-y-10">
          {/* Project 1: Chibi Papercraft Japan */}
          <article className="bg-white border border-[#e6dfd5] rounded-3xl p-6 sm:p-8 shadow-cozy grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#5f9670]/12 text-[#417350] border border-[#5f9670]/25">
                  Live Interactive Showcase
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#faf7f2] text-[#4f4843] border border-[#e6dfd5]">
                  Unity 2022.3+ • URP / Built-in
                </span>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#262220]">
                Chibi Papercraft Japan
              </h2>

              <p className="text-sm text-[#6e655f] font-medium leading-relaxed">
                A stylized Feudal Japan low-poly 3D asset pack with a cardboard
                &amp; papercraft look. Includes rigged chibi characters with 11
                animations, pre-built buildings, snapping modular walls and
                roofs, props, and trees sharing a single 2048×2048 texture
                atlas.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#faf7f2] border border-[#e6dfd5] rounded-2xl p-3 text-center">
                  <div className="text-xl font-extrabold text-[#d96b52]">
                    {chibiCounts.characters}
                  </div>
                  <div className="text-[11px] font-semibold text-[#6e655f]">
                    Rigged Chibis
                  </div>
                </div>
                <div className="bg-[#faf7f2] border border-[#e6dfd5] rounded-2xl p-3 text-center">
                  <div className="text-xl font-extrabold text-[#262220]">
                    {chibiCounts.buildings}
                  </div>
                  <div className="text-[11px] font-semibold text-[#6e655f]">
                    Buildings
                  </div>
                </div>
                <div className="bg-[#faf7f2] border border-[#e6dfd5] rounded-2xl p-3 text-center">
                  <div className="text-xl font-extrabold text-[#262220]">
                    {chibiCounts.blocks}
                  </div>
                  <div className="text-[11px] font-semibold text-[#6e655f]">
                    Modular Kits
                  </div>
                </div>
                <div className="bg-[#faf7f2] border border-[#e6dfd5] rounded-2xl p-3 text-center">
                  <div className="text-xl font-extrabold text-[#262220]">
                    {chibiCounts.propsAndTrees}
                  </div>
                  <div className="text-[11px] font-semibold text-[#6e655f]">
                    Props &amp; Trees
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/projects/chibi-papercraft-japan"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#d96b52] hover:bg-[#c85c44] text-white text-xs font-bold shadow-cozy-sm hover:-translate-y-0.5 transition-all"
                >
                  Open Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://polyport-studio.itch.io/samurai-realm-vol-2-expanded-lightweight-edition"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#faf7f2] text-[#262220] text-xs font-bold border border-[#e6dfd5] shadow-cozy-sm hover:-translate-y-0.5 transition-all"
                >
                  Get on itch.io
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f3ede3] hover:bg-[#ebe2d5] text-[#262220] text-xs font-bold border border-[#e6dfd5] transition-all"
                >
                  Request Sample / License
                </Link>
              </div>
            </div>

            {/* Main Demo Video */}
            <div className="lg:col-span-6">
              <div className="bg-[#f3ede3] border border-[#e6dfd5] rounded-2xl p-2.5 shadow-cozy-sm">
                <div className="relative rounded-xl overflow-hidden bg-black aspect-video">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/Iw5KnAM5TEw"
                    title="Chibi Papercraft Japan — Demo Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </article>

          {/* Project 2: Modular Characters Pack */}
          <article className="bg-white border border-[#e6dfd5] rounded-3xl p-6 sm:p-8 shadow-cozy grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#5b8ec9]/12 text-[#4372aa] border border-[#5b8ec9]/25">
                  Live Project Page
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#faf7f2] text-[#4f4843] border border-[#e6dfd5]">
                  Unity 6 (6000.x) • URP
                </span>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#262220]">
                Modular Characters Pack
              </h2>

              <p className="text-sm text-[#6e655f] font-medium leading-relaxed">
                A modular character creation &amp; wardrobe pack for Unity 6
                URP. Includes Female and Male base rigs, 137 swappable tops,
                bottoms, hairstyles, beards, shoes, and accessories, plus a
                no-code Character Builder, runtime{" "}
                <code className="font-mono font-bold text-[#262220]">
                  CharacterWardrobe
                </code>{" "}
                API, hair spring physics, AutoBlink, 11 expressions, and 6
                lip-sync visemes.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#faf7f2] border border-[#e6dfd5] rounded-2xl p-3 text-center">
                  <div className="text-xl font-extrabold text-[#5b8ec9]">
                    139
                  </div>
                  <div className="text-[11px] font-semibold text-[#6e655f]">
                    FBX Models
                  </div>
                </div>
                <div className="bg-[#faf7f2] border border-[#e6dfd5] rounded-2xl p-3 text-center">
                  <div className="text-xl font-extrabold text-[#262220]">7</div>
                  <div className="text-[11px] font-semibold text-[#6e655f]">
                    Color Palettes
                  </div>
                </div>
                <div className="bg-[#faf7f2] border border-[#e6dfd5] rounded-2xl p-3 text-center">
                  <div className="text-xl font-extrabold text-[#262220]">
                    11
                  </div>
                  <div className="text-[11px] font-semibold text-[#6e655f]">
                    Expressions
                  </div>
                </div>
                <div className="bg-[#faf7f2] border border-[#e6dfd5] rounded-2xl p-3 text-center">
                  <div className="text-xl font-extrabold text-[#262220]">6</div>
                  <div className="text-[11px] font-semibold text-[#6e655f]">
                    Lip-Sync Visemes
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/projects/modular-characters-pack"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5b8ec9] hover:bg-[#497db8] text-white text-xs font-bold shadow-cozy-sm hover:-translate-y-0.5 transition-all"
                >
                  Open Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://polyport-studio.itch.io/modular-character-pack-modern-life"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#faf7f2] text-[#262220] text-xs font-bold border border-[#e6dfd5] shadow-cozy-sm hover:-translate-y-0.5 transition-all"
                >
                  Get on itch.io
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f3ede3] hover:bg-[#ebe2d5] text-[#262220] text-xs font-bold border border-[#e6dfd5] transition-all"
                >
                  Request Sample / License
                </Link>
              </div>
            </div>

            {/* Main Demo Video */}
            <div className="lg:col-span-6">
              <div className="bg-[#f3ede3] border border-[#e6dfd5] rounded-2xl p-2.5 shadow-cozy-sm">
                <div className="relative rounded-xl overflow-hidden bg-black aspect-video">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/A4zPlcUbG9k"
                    title="Modular Characters Pack — Demo Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </article>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
