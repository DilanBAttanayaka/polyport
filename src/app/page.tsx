import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  Cpu,
  Layers,
  Palette,
  Sparkles,
  Wrench,
  CheckCircle2,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactSection from "@/components/ContactSection";
import { ASSET_LIST } from "@/data/chibi-japan";

export default function PolyportHomePage() {
  const services = [
    {
      icon: Sparkles,
      accent: "bg-[#d96b52]/12 text-[#d96b52] border-[#d96b52]/25",
      title: "Optimized Low-Poly Meshes",
      description:
        "Clean topology with low triangle counts, zero N-gons, and consistent scale for smooth performance on mobile, PC, and VR.",
    },
    {
      icon: Layers,
      accent: "bg-[#5b8ec9]/15 text-[#4372aa] border-[#5b8ec9]/25",
      title: "Low-Size Optimized Textures",
      description:
        "Shared texture atlases and lightweight material setups that keep draw calls, VRAM usage, and download sizes small.",
    },
    {
      icon: Box,
      accent: "bg-[#e3a83b]/15 text-[#b37b14] border-[#e3a83b]/30",
      title: "Modular & Rigged Assets",
      description:
        "Grid-snapped environment pieces, swappable character parts, and tested rigs ready to drop into Unity or Unreal.",
    },
    {
      icon: Wrench,
      accent: "bg-[#5f9670]/15 text-[#417350] border-[#5f9670]/25",
      title: "Ready-to-Use Asset Packs",
      description:
        "Every pack ships with organized prefabs, clean FBX exports, and straightforward documentation.",
    },
  ];

  const pipelineSteps = [
    {
      step: "01",
      title: "Silhouette & Scale Blockout",
      detail:
        "Every character, prop, and wall piece is blocked out in real-world Unity units with consistent proportions and grid snapping.",
    },
    {
      step: "02",
      title: "Clean Low-Poly & Atlas UVs",
      detail:
        "Models are sculpted with crisp stylized forms and packed into shared texture atlases to minimize draw calls.",
    },
    {
      step: "03",
      title: "Rigging, Blendshapes & Engine QA",
      detail:
        "Characters are rigged, animated, and tested directly in Unity (URP & Built-in) with verified FBX/GLB exports before release.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#262220] font-sans selection:bg-[#d96b52]/15 selection:text-[#d96b52]">
      <SiteHeader />

      <main className="max-w-7xl mx-auto w-full px-6 flex-1">
        {/* Hero Section */}
        <section className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-[#4f4843] border border-[#e6dfd5] shadow-cozy-sm">
              <span className="w-2 h-2 rounded-full bg-[#d96b52]" />
              Polyport 3D Studio • Stylized &amp; Low-Poly Assets
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#262220]">
              Cozy Low-Poly Worlds,{" "}
              <span className="text-[#d96b52]">Ready for Your Engine.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#6e655f] font-medium leading-relaxed max-w-xl">
              Polyport is a 3D art studio making stylized characters, modular
              environments, and optimized Unity asset packs.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#d96b52] hover:bg-[#c85c44] text-white text-sm font-bold shadow-cozy hover:-translate-y-0.5 transition-all"
              >
                Explore All Packs
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white hover:bg-[#f3ede3] text-[#262220] text-sm font-bold border border-[#e6dfd5] shadow-cozy-sm hover:-translate-y-0.5 transition-all"
              >
                Hire Polyport
              </a>
            </div>

            {/* Studio Stats */}
            <div className="grid grid-cols-2 gap-3 pt-4 max-w-md">
              <div className="bg-white border border-[#e6dfd5] rounded-2xl p-4 shadow-cozy-sm">
                <div className="text-2xl font-extrabold text-[#d96b52]">
                  {ASSET_LIST.length + 139}+
                </div>
                <div className="text-[11px] font-semibold text-[#6e655f] mt-0.5">
                  Game-Ready Models
                </div>
              </div>
              <div className="bg-white border border-[#e6dfd5] rounded-2xl p-4 shadow-cozy-sm">
                <div className="text-2xl font-extrabold text-[#5b8ec9]">
                  2
                </div>
                <div className="text-[11px] font-semibold text-[#6e655f] mt-0.5">
                  Complete Asset Packs
                </div>
              </div>
            </div>

            {/* Engines & Marketplaces */}
            <div className="pt-2 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#7b716a] block">
                Built For &amp; Available On
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {/* Unity Asset Store */}
                <a
                  href="https://assetstore.unity.com/publishers/150926?preview=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white hover:bg-[#faf7f2] border border-[#e6dfd5] shadow-cozy-sm hover:-translate-y-0.5 transition-all text-xs font-bold text-[#262220]"
                >
                  <Image
                    src="/icons/unity.png"
                    alt="Unity Asset Store"
                    width={16}
                    height={16}
                    className="w-4 h-4 object-contain"
                  />
                  <span>Unity</span>
                </a>

                {/* Unreal Fab */}
                <a
                  href="https://www.fab.com/sellers/Studio%20Polyport"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white hover:bg-[#faf7f2] border border-[#e6dfd5] shadow-cozy-sm hover:-translate-y-0.5 transition-all text-xs font-bold text-[#262220]"
                >
                  <Image
                    src="/icons/unreal.png"
                    alt="Unreal Fab"
                    width={16}
                    height={16}
                    className="w-4 h-4 object-contain"
                  />
                  <span>Unreal Fab</span>
                </a>

                {/* itch.io */}
                <a
                  href="https://polyport-studio.itch.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white hover:bg-[#faf7f2] border border-[#e6dfd5] shadow-cozy-sm hover:-translate-y-0.5 transition-all text-xs font-bold text-[#262220]"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#fa5c5c]" aria-hidden="true">
                    <path d="M3.13 2.5C2.06 3.13 1 5.15 1 6.23v1.1c0 1.38 1.29 2.61 2.44 2.61 1.4 0 2.56-1.16 2.56-2.54 0 1.38 1.12 2.54 2.52 2.54s2.48-1.16 2.48-2.54c0 1.38 1.18 2.54 2.58 2.54h.84c1.4 0 2.58-1.16 2.58-2.54 0 1.38 1.08 2.54 2.48 2.54s2.52-1.16 2.52-2.54c0 1.38 1.16 2.54 2.56 2.54C21.71 9.94 23 8.71 23 7.33v-1.1c0-1.08-1.06-3.1-2.13-3.73-3.21-.13-6.11-.17-8.87-.17s-5.66.04-8.87.17ZM9.5 11.45c-.79 0-1.48.43-1.85 1.08-.37-.65-1.06-1.08-1.85-1.08-.65 0-1.23.29-1.63.74L3 19.6c0 1.05.9 1.9 2 1.9h14c1.1 0 2-.85 2-1.9l-1.17-7.41a2.14 2.14 0 0 0-1.63-.74c-.79 0-1.48.43-1.85 1.08a2.14 2.14 0 0 0-1.85-1.08h-5Zm2.5 2.05 2.6 2.5h-1.6v2.7h-2V16H9.4l2.6-2.5Z" />
                  </svg>
                  <span>itch.io</span>
                </a>

                {/* CGTrader */}
                <a
                  href="https://www.cgtrader.com/designers/polyport-studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white hover:bg-[#faf7f2] border border-[#e6dfd5] shadow-cozy-sm hover:-translate-y-0.5 transition-all text-xs font-bold text-[#262220]"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#22a6f2]" aria-hidden="true">
                    <path d="M12 1.5 2.8 6.8v10.4L12 22.5l9.2-5.3V6.8L12 1.5Zm0 2.4 6.9 4-6.9 4-6.9-4 6.9-4Zm-7.1 5.9 6.1 3.5v6.8l-6.1-3.5V9.8Zm14.2 0v6.8l-6.1 3.5v-6.8l6.1-3.5Z" />
                  </svg>
                  <span>CGTrader</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Featured Asset Packs Showcase */}
          <div className="lg:col-span-6">
            <div className="bg-[#f3ede3] border border-[#e6dfd5] rounded-3xl p-4 sm:p-5 shadow-cozy-lg space-y-4">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-[#262220] flex items-center gap-2">
                  <Palette className="w-4 h-4 text-[#d96b52]" />
                  Featured Asset Packs
                </span>
                <Link
                  href="/projects"
                  className="text-[11px] font-bold text-[#d96b52] hover:underline flex items-center gap-1"
                >
                  Browse All Packs <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Pack 1: Chibi Papercraft Japan */}
                <Link
                  href="/projects/chibi-papercraft-japan"
                  className="group bg-white border border-[#e6dfd5] rounded-2xl p-3.5 shadow-cozy-sm hover:-translate-y-0.5 hover:shadow-cozy transition-all flex flex-col justify-between gap-3"
                >
                  <div className="space-y-3">
                    <div className="relative h-44 w-full rounded-xl overflow-hidden bg-[#1c1917]">
                      <Image
                        src="/images/chibi-japan-cover.jpg"
                        alt="Chibi Papercraft Japan Asset Pack"
                        fill
                        sizes="(max-width: 768px) 90vw, 260px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2.5 left-2.5 text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white/95 text-[#262220] shadow-sm">
                        {ASSET_LIST.length} Assets
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#262220]">
                        Chibi Papercraft Japan
                      </h3>
                      <p className="text-[11px] text-[#6e655f] font-medium mt-1 leading-relaxed">
                        Complete Feudal Japan pack: 12 rigged chibis, 5
                        buildings, modular blocks &amp; props.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 border-t border-[#f0eae1] text-[11px] font-bold text-[#d96b52]">
                    <span>Inspect Pack</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>

                {/* Pack 2: Modular Characters Pack */}
                <Link
                  href="/projects/modular-characters-pack"
                  className="group bg-white border border-[#e6dfd5] rounded-2xl p-3.5 shadow-cozy-sm hover:-translate-y-0.5 hover:shadow-cozy transition-all flex flex-col justify-between gap-3"
                >
                  <div className="space-y-3">
                    <div className="relative h-44 w-full rounded-xl overflow-hidden bg-[#2b4c9b]">
                      <Image
                        src="/images/modular-pack-cover.jpg"
                        alt="Modular Characters Pack"
                        fill
                        sizes="(max-width: 768px) 90vw, 260px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2.5 left-2.5 text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white/95 text-[#262220] shadow-sm">
                        139 Models • Unity 6
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#262220]">
                        Modular Characters Pack
                      </h3>
                      <p className="text-[11px] text-[#6e655f] font-medium mt-1 leading-relaxed">
                        Female &amp; Male bases, 137 wardrobe items, Character
                        Builder &amp; blendshapes.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 border-t border-[#f0eae1] text-[11px] font-bold text-[#5b8ec9]">
                    <span>Inspect Pack</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              </div>

              <div className="bg-white border border-[#e6dfd5] rounded-2xl px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs shadow-cozy-sm">
                <span className="font-medium text-[#6e655f]">
                  All assets are sold as complete, engine-ready packs.
                </span>
                <a
                  href="#contact"
                  className="font-bold text-[#d96b52] hover:underline whitespace-nowrap"
                >
                  Need a custom pack? →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="py-14 border-t border-[#e6dfd5] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#d96b52]">
                Portfolio Showcase
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#262220]">
                Featured 3D Asset Packs
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl bg-white hover:bg-[#f3ede3] border border-[#e6dfd5] shadow-cozy-sm transition-all self-start sm:self-auto"
            >
              View All Projects
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Card 1: Chibi Papercraft Japan */}
            <div className="bg-white border border-[#e6dfd5] rounded-3xl p-6 shadow-cozy flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#5f9670]/12 text-[#417350] border border-[#5f9670]/25">
                    Interactive 3D Viewer Live
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#7b716a]">
                    {ASSET_LIST.length} Assets
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 bg-[#faf7f2] border border-[#e6dfd5] rounded-2xl p-2.5">
                  <div className="relative h-28 rounded-xl overflow-hidden bg-[#1c1917]">
                    <Image
                      src="/images/char-ninja.png"
                      alt="Chibi Ninja"
                      fill
                      sizes="(max-width: 768px) 30vw, 180px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-28 rounded-xl overflow-hidden bg-[#1c1917]">
                    <Image
                      src="/images/build-1.png"
                      alt="Papercraft Dojo"
                      fill
                      sizes="(max-width: 768px) 30vw, 180px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-28 rounded-xl overflow-hidden bg-[#1c1917]">
                    <Image
                      src="/images/tree-sakura.png"
                      alt="Sakura Tree"
                      fill
                      sizes="(max-width: 768px) 30vw, 180px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-[#262220]">
                    Chibi Papercraft Japan
                  </h3>
                  <p className="text-sm text-[#6e655f] font-medium leading-relaxed">
                    12 rigged chibi characters with 11 animations, 5 pre-built
                    buildings, modular snapping blocks, props, and stylized
                    trees for Unity 2022.3+.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#f0eae1]">
                <Link
                  href="/projects/chibi-papercraft-japan"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#d96b52] hover:bg-[#c85c44] text-white text-xs font-bold shadow-cozy-sm hover:-translate-y-0.5 transition-all"
                >
                  Open Project Page
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://polyport-studio.itch.io/samurai-realm-vol-2-expanded-lightweight-edition"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#faf7f2] hover:bg-[#f3ede3] text-[#262220] text-xs font-bold border border-[#e6dfd5] shadow-cozy-sm hover:-translate-y-0.5 transition-all"
                >
                  Get on itch.io
                </a>
              </div>
            </div>

            {/* Card 2: Modular Characters Pack */}
            <div className="bg-white border border-[#e6dfd5] rounded-3xl p-6 shadow-cozy flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#5b8ec9]/12 text-[#4372aa] border border-[#5b8ec9]/25">
                    Unity 6 (6000.x) • URP
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#7b716a]">
                    139 FBX Models
                  </span>
                </div>

                <div className="bg-[#faf7f2] border border-[#e6dfd5] rounded-2xl p-2 overflow-hidden">
                  <video
                    src="/videos/demo_scene_customizer.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full aspect-video object-contain rounded-xl bg-black"
                  />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-[#262220]">
                    Modular Characters Pack
                  </h3>
                  <p className="text-sm text-[#6e655f] font-medium leading-relaxed">
                    137 modular tops, bottoms, hairstyles, beards, shoes &amp;
                    accessories across Male and Female bases, with Character
                    Builder, runtime C# API, hair spring physics &amp; 17+
                    blendshapes.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#f0eae1]">
                <Link
                  href="/projects/modular-characters-pack"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5b8ec9] hover:bg-[#497db8] text-white text-xs font-bold shadow-cozy-sm hover:-translate-y-0.5 transition-all"
                >
                  Open Project Page
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://polyport-studio.itch.io/modular-character-pack-modern-life"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#faf7f2] hover:bg-[#f3ede3] text-[#262220] text-xs font-bold border border-[#e6dfd5] shadow-cozy-sm hover:-translate-y-0.5 transition-all"
                >
                  Get on itch.io
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="py-14 border-t border-[#e6dfd5] space-y-8"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#d96b52]">
              What Polyport Does
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#262220]">
              Optimized Low-Poly Asset Packs
            </h2>
            <p className="text-sm text-[#6e655f] font-medium">
              We create game-ready 3D asset packs with clean low-poly meshes and
              lightweight, optimized textures to keep your project fast and
              small.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="bg-white border border-[#e6dfd5] rounded-3xl p-6 shadow-cozy-sm flex flex-col gap-4"
                >
                  <div
                    className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${service.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-[#262220]">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#6e655f] font-medium leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pipeline Section */}
        <section
          id="pipeline"
          className="py-14 border-t border-[#e6dfd5] space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#d96b52] flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                Production Standards
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#262220]">
                How We Build Every Asset Pack
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#417350] bg-[#5f9670]/12 px-3.5 py-2 rounded-xl border border-[#5f9670]/25">
              <CheckCircle2 className="w-4 h-4" />
              Zero N-gons • Clean Pivots • Tested in Unity
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pipelineSteps.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#e6dfd5] rounded-3xl p-6 shadow-cozy-sm space-y-3"
              >
                <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#f3ede3] text-[#262220] border border-[#e6dfd5]">
                  STEP {item.step}
                </span>
                <h3 className="font-bold text-xl text-[#262220]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#6e655f] font-medium leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
