"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Code2,
  Cpu,
  Layers,
  Palette,
  Sliders,
  Sparkles,
  Users,
  CheckCircle2,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactSection from "@/components/ContactSection";

interface ShowcaseTab {
  id: string;
  label: string;
  group: "Female" | "Male" | "Shared" | "Animation";
  count: string;
  image?: string;
  videoSrc?: string;
  description: string;
}

const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: "blendshapes",
    label: "Blendshapes & Visemes",
    group: "Animation",
    count: "11 Expressions • 6 Visemes",
    videoSrc: "/videos/blend_shapes.mp4",
    description:
      "Live facial blendshape demo showcasing 11 emotion presets, 6 lip-sync visemes, AutoBlink, and ear-tucking utility.",
  },
  {
    id: "female-top",
    label: "Female – Top",
    group: "Female",
    count: "19 Tops",
    image: "/modular-pack/2.png",
    description:
      "19 stylized tops including hoodies, blazers, collared shirts, sweaters, crop tops, and striped tees. Works with all 7 color palettes.",
  },
  {
    id: "female-bottom",
    label: "Female – Bottom",
    group: "Female",
    count: "16 Bottoms",
    image: "/modular-pack/1.png",
    description:
      "16 trousers, cargo joggers, skirts, and shorts, including _BT variants made to tuck cleanly into _BT boots.",
  },
  {
    id: "male-top",
    label: "Male – Top",
    group: "Male",
    count: "15 Tops",
    image: "/modular-pack/5.png",
    description:
      "15 male tops including striped sweaters, dress shirts with ties, blazers, jackets, and casual tees.",
  },
  {
    id: "male-top-textured",
    label: "Male – Top Textured",
    group: "Male",
    count: "Patterned Variants",
    image: "/modular-pack/6.png",
    description:
      "Dedicated textured casual shirts featuring floral, botanical, celestial, geometric, and dragon-wave prints.",
  },
  {
    id: "male-bottom",
    label: "Male – Bottom",
    group: "Male",
    count: "11 Bottoms",
    image: "/modular-pack/4.png",
    description:
      "11 belted trousers, chinos, joggers, and shorts with _BT boot-ready variants and full palette support.",
  },
  {
    id: "male-hair",
    label: "Male – Hair",
    group: "Male",
    count: "16 Hairstyles",
    image: "/modular-pack/10.png",
    description:
      "16 male hairstyles including short crops, long tied hair, beanies, and caps, paired with 5 hair color materials and 7 hat palettes.",
  },
  {
    id: "male-beard",
    label: "Male – Beard",
    group: "Male",
    count: "10 Beards",
    image: "/modular-pack/8.png",
    description:
      "10 modular facial hair styles from full beards and goatees to mustaches, matching all 5 hair color materials.",
  },
  {
    id: "shoes",
    label: "Shoes",
    group: "Shared",
    count: "13 Footwear Pairs",
    image: "/modular-pack/3.png",
    description:
      "8 female and 5 male footwear styles including sneakers, lace-up boots (_BT), heels, sandals, flip-flops, and dress shoes.",
  },
  {
    id: "accessories",
    label: "Accessories",
    group: "Shared",
    count: "18 Accessories",
    image: "/modular-pack/7.png",
    description:
      "2 glasses styles (round & square), 2 smartwatches (Female & Male), and 14 stylized earrings.",
  },
];

const PALETTES = [
  "Classic Cozy",
  "Cozy Winter",
  "Dreamy",
  "Nature",
  "Pastel",
  "Sunny",
  "Warm Autumn",
];

const EXPRESSIONS = [
  "happy",
  "smile",
  "laugh",
  "sad",
  "sniffle",
  "cry",
  "upset",
  "angry_1",
  "angry_2",
  "surprised",
  "jaw_open",
];

const VISEMES = ["AI", "BMP", "CDGKNRSTXYZ", "FV", "OUQW", "Sh"];

export default function ModularCharactersPackPage() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>(SHOWCASE_TABS[0]);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#262220] font-sans selection:bg-[#5b8ec9]/15 selection:text-[#4372aa]">
      <SiteHeader />

      <main className="max-w-7xl mx-auto w-full px-6 py-10 flex-1 space-y-14">
        {/* Breadcrumb */}
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6e655f] hover:text-[#262220] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Projects
          </Link>
        </div>

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#5b8ec9]/12 text-[#4372aa] border border-[#5b8ec9]/25">
                <Users className="w-3.5 h-3.5" />
                Unity 6 (6000.x) • URP
              </span>
              <span className="px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-white text-[#4f4843] border border-[#e6dfd5] shadow-cozy-sm">
                139 FBX Models
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-[#262220]">
              Modular Characters Pack
            </h1>

            <p className="text-sm sm:text-base text-[#6e655f] font-medium leading-relaxed">
              A stylized character creation &amp; wardrobe system for Unity 6
              URP. Mix and match 137 modular clothing, hair, beard, footwear,
              and accessory pieces across Male and Female bases, with a no-code
              Character Builder, runtime C# wardrobe API, hair spring physics,
              and facial blendshapes.
            </p>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white border border-[#e6dfd5] rounded-2xl p-3.5 text-center shadow-cozy-sm">
                <div className="text-xl font-extrabold text-[#5b8ec9]">
                  139
                </div>
                <div className="text-[11px] font-semibold text-[#6e655f]">
                  Total Models
                </div>
              </div>
              <div className="bg-white border border-[#e6dfd5] rounded-2xl p-3.5 text-center shadow-cozy-sm">
                <div className="text-xl font-extrabold text-[#d96b52]">7</div>
                <div className="text-[11px] font-semibold text-[#6e655f]">
                  Color Palettes
                </div>
              </div>
              <div className="bg-white border border-[#e6dfd5] rounded-2xl p-3.5 text-center shadow-cozy-sm">
                <div className="text-xl font-extrabold text-[#5f9670]">
                  17+
                </div>
                <div className="text-[11px] font-semibold text-[#6e655f]">
                  Blendshapes
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#showcase"
                className="px-5 py-2.5 rounded-xl bg-[#5b8ec9] hover:bg-[#497db8] text-white text-xs font-bold shadow-cozy-sm hover:-translate-y-0.5 transition-all"
              >
                Explore Wardrobe Categories
              </a>
              <a
                href="https://polyport-studio.itch.io/modular-character-pack-modern-life"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#fa5c5c] hover:bg-[#e54d4d] text-white text-xs font-bold shadow-cozy-sm hover:-translate-y-0.5 transition-all"
              >
                Get on itch.io
              </a>
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-xl bg-white hover:bg-[#f3ede3] text-[#262220] text-xs font-bold border border-[#e6dfd5] shadow-cozy-sm hover:-translate-y-0.5 transition-all"
              >
                License / Request Sample
              </a>
            </div>
          </div>

          {/* Right Hero: YouTube Pack Demo Video */}
          <div className="lg:col-span-7">
            <div className="bg-[#f3ede3] border border-[#e6dfd5] rounded-3xl p-3 shadow-cozy-lg">
              <div className="relative rounded-2xl overflow-hidden bg-black aspect-video">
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
        </section>

        {/* Interactive Wardrobe Showcase */}
        <section
          id="showcase"
          className="py-10 border-t border-[#e6dfd5] space-y-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5b8ec9]">
              Asset Breakdown
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#262220]">
              Wardrobe &amp; Customization Showcase
            </h2>
            <p className="text-sm text-[#6e655f] font-medium">
              Select a category below to inspect the rendered outfits,
              hairstyles, beards, footwear, accessories, and facial blendshapes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Single-column category tabs */}
            <div className="lg:col-span-3 flex flex-col justify-between gap-1 bg-white border border-[#e6dfd5] rounded-2xl p-2.5 shadow-cozy-sm">
              {SHOWCASE_TABS.map((tab) => {
                const active = activeTab.id === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? "bg-[#5b8ec9] text-white shadow-cozy-sm"
                        : "text-[#4f4843] hover:bg-[#faf7f2]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[#f3ede3] text-[#6e655f]"
                      }`}
                    >
                      {tab.group}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Compact Showcase Viewer */}
            <div className="lg:col-span-9 bg-white border border-[#e6dfd5] rounded-3xl p-4 sm:p-5 shadow-cozy space-y-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#f3ede3] text-[#4f4843] border border-[#e6dfd5]">
                    {activeTab.group}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#262220]">
                    {activeTab.label}
                  </h3>
                </div>
                <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#faf7f2] border border-[#e6dfd5] self-start sm:self-auto">
                  {activeTab.count}
                </span>
              </div>

              <div className="relative w-full aspect-video lg:aspect-auto lg:h-[320px] rounded-2xl overflow-hidden bg-[#2a2f3a]">
                {activeTab.videoSrc ? (
                  <video
                    key={activeTab.videoSrc}
                    src={activeTab.videoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  activeTab.image && (
                    <Image
                      src={activeTab.image}
                      alt={activeTab.label}
                      fill
                      sizes="(max-width: 1024px) 100vw, 860px"
                      className="object-contain"
                    />
                  )
                )}
              </div>

              <p className="text-xs sm:text-sm text-[#6e655f] font-medium">
                {activeTab.description}
              </p>
            </div>
          </div>
        </section>

        {/* Hair & Jiggle Physics Section */}
        <section
          id="physics"
          className="py-10 border-t border-[#e6dfd5] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#d96b52]/12 text-[#d96b52] border border-[#d96b52]/25">
              Built-In Secondary Motion
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#262220]">
              Hair &amp; Jiggle Physics
            </h2>
            <p className="text-sm text-[#6e655f] font-medium leading-relaxed">
              Every character prefab supports real-time secondary motion out of
              the box, keeping hairstyles, ponytails, and body motion responsive
              during movement and idle animations without third-party plugins.
            </p>

            <div className="space-y-3">
              <div className="bg-white border border-[#e6dfd5] rounded-2xl p-4 shadow-cozy-sm">
                <div className="text-xs font-mono font-bold text-[#262220]">
                  HairSpringBone.cs
                </div>
                <p className="text-xs text-[#6e655f] font-medium mt-1">
                  Fixed-timestep Verlet spring-bone physics with 25m distance
                  culling and pre-allocated arrays for zero per-frame GC.
                </p>
              </div>
              <div className="bg-white border border-[#e6dfd5] rounded-2xl p-4 shadow-cozy-sm">
                <div className="text-xs font-mono font-bold text-[#262220]">
                  HairCollider.cs
                </div>
                <p className="text-xs text-[#6e655f] font-medium mt-1">
                  Analytic sphere and capsule collision bounds with rest-pose
                  fitting to prevent hair from clipping into the head or torso.
                </p>
              </div>
              <div className="bg-white border border-[#e6dfd5] rounded-2xl p-4 shadow-cozy-sm">
                <div className="text-xs font-mono font-bold text-[#262220]">
                  BodyJiggle.cs
                </div>
                <p className="text-xs text-[#6e655f] font-medium mt-1">
                  Moving-frame spring-damper solver with automatic clothing
                  attenuation and teleport safety.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#f3ede3] border border-[#e6dfd5] rounded-3xl p-3 shadow-cozy">
              <div className="rounded-2xl overflow-hidden bg-black aspect-video">
                <video
                  src="/videos/hair_and_jiggle_physics.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Character Builder & Runtime API */}
        <section className="py-10 border-t border-[#e6dfd5] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white border border-[#e6dfd5] rounded-3xl p-6 shadow-cozy space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#e3a83b]/15 border border-[#e3a83b]/30 flex items-center justify-center">
                <Sliders className="w-5 h-5 text-[#b37b14]" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#262220]">
                  No-Code Character Builder
                </h2>
                <p className="text-xs text-[#6e655f] font-semibold">
                  Window → Modular Characters → Character Builder
                </p>
              </div>
            </div>

            <ol className="space-y-2.5 text-xs sm:text-sm text-[#6e655f] font-medium">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#5f9670] shrink-0 mt-0.5" />
                <span>
                  Drag{" "}
                  <code className="font-mono font-bold text-[#262220]">
                    PF_Female_Base
                  </code>{" "}
                  or{" "}
                  <code className="font-mono font-bold text-[#262220]">
                    PF_Male_Base
                  </code>{" "}
                  into your scene.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#5f9670] shrink-0 mt-0.5" />
                <span>
                  Preview outfits and{" "}
                  <code className="font-mono font-bold text-[#262220]">
                    HairSpringBone
                  </code>{" "}
                  physics live in Play Mode.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#5f9670] shrink-0 mt-0.5" />
                <span>
                  Mix Head Variants, Wardrobe Items, Skin/Eye/Hair/Outfit
                  Palettes, or click <strong>Randomize Outfit</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#5f9670] shrink-0 mt-0.5" />
                <span>
                  Click <strong>Add Prefab</strong> in Edit Mode to save a clean
                  preset directly to{" "}
                  <code className="font-mono font-bold text-[#262220]">
                    Prefabs/Presets/
                  </code>
                  .
                </span>
              </li>
            </ol>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#e6dfd5] rounded-3xl p-6 shadow-cozy space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#5b8ec9]/15 border border-[#5b8ec9]/25 flex items-center justify-center text-[#4372aa]">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#262220]">
                  Runtime Wardrobe C# API
                </h2>
                <p className="text-xs text-[#6e655f] font-semibold">
                  Auto-rebinds armature &amp; hides covered body meshes
                </p>
              </div>
            </div>

            <pre className="bg-[#231f1e] text-[#faf7f2] rounded-2xl p-4 text-xs font-mono overflow-x-auto leading-relaxed">
{`using ModularCharacters;

// Equip item (auto-rebinds skeleton, preserves hair bones)
wardrobe.Equip(topPrefab);

// Unequip slot (restores covered body parts)
wardrobe.Unequip(WardrobeSlot.Top);

// Swap skin, eye, hair, or outfit materials
wardrobe.SetSkinMaterial(skinMaterial);`}
            </pre>
          </div>
        </section>

        {/* Palettes, Blendshapes & Technical Specs */}
        <section className="py-10 border-t border-[#e6dfd5] grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#e6dfd5] rounded-3xl p-6 shadow-cozy-sm space-y-3">
            <div className="flex items-center gap-2 font-extrabold text-lg text-[#262220]">
              <Palette className="w-5 h-5 text-[#d96b52]" />
              Materials &amp; Palettes
            </div>
            <p className="text-xs text-[#6e655f] font-medium">
              7 outfit palettes + 5 skin tones + 5 eye styles + 5 hair colors:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PALETTES.map((p) => (
                <span
                  key={p}
                  className="px-2.5 py-1 rounded-lg bg-[#faf7f2] border border-[#e6dfd5] text-[11px] font-semibold text-[#4f4843]"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#e6dfd5] rounded-3xl p-6 shadow-cozy-sm space-y-3">
            <div className="flex items-center gap-2 font-extrabold text-lg text-[#262220]">
              <Sparkles className="w-5 h-5 text-[#5b8ec9]" />
              Expressions &amp; Visemes
            </div>
            <p className="text-xs text-[#6e655f] font-medium">
              11 facial expressions, 6 lip-sync visemes, plus{" "}
              <code className="font-mono font-bold text-[#262220]">
                AutoBlink
              </code>{" "}
              and{" "}
              <code className="font-mono font-bold text-[#262220]">
                tuck_ears
              </code>
              :
            </p>
            <div className="flex flex-wrap gap-1.5">
              {EXPRESSIONS.map((e) => (
                <span
                  key={e}
                  className="px-2 py-0.5 rounded bg-[#f3ede3] border border-[#e6dfd5] text-[10px] font-mono font-semibold text-[#4f4843]"
                >
                  {e}
                </span>
              ))}
              {VISEMES.map((v) => (
                <span
                  key={v}
                  className="px-2 py-0.5 rounded bg-[#5b8ec9]/12 border border-[#5b8ec9]/25 text-[10px] font-mono font-semibold text-[#4372aa]"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#e6dfd5] rounded-3xl p-6 shadow-cozy-sm space-y-3">
            <div className="flex items-center gap-2 font-extrabold text-lg text-[#262220]">
              <Cpu className="w-5 h-5 text-[#5f9670]" />
              Included Scripts &amp; Demo
            </div>
            <ul className="text-xs text-[#6e655f] font-medium space-y-1.5">
              <li className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#262220]" />
                <span>
                  <code className="font-mono font-bold text-[#262220]">
                    CharacterWardrobe
                  </code>
                  ,{" "}
                  <code className="font-mono font-bold text-[#262220]">
                    WardrobeItem
                  </code>
                  ,{" "}
                  <code className="font-mono font-bold text-[#262220]">
                    RebindArmature
                  </code>
                </span>
              </li>
              <li>
                •{" "}
                <code className="font-mono font-bold text-[#262220]">
                  HairSpringBone
                </code>
                ,{" "}
                <code className="font-mono font-bold text-[#262220]">
                  HairCollider
                </code>{" "}
                &amp;{" "}
                <code className="font-mono font-bold text-[#262220]">
                  BodyJiggle
                </code>
              </li>
              <li>
                •{" "}
                <code className="font-mono font-bold text-[#262220]">
                  ModularCharactersDemo.unity
                </code>{" "}
                dressing room scene + UI Toolkit customizer
              </li>
              <li>
                •{" "}
                <code className="font-mono font-bold text-[#262220]">_BT</code>{" "}
                naming convention for clean pants-to-boots alignment
              </li>
            </ul>
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
