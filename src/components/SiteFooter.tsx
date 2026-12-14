import Link from "next/link";
import { SOCIAL_LINKS, STORE_LINKS } from "@/data/links";
import { ExternalLinkIcon } from "@/components/ExternalLinkIcon";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#e6dfd5] bg-[#faf7f2] py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 text-xs text-[#7b716a] font-medium">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} Polyport Studio. Stylized 3D Asset Packs
            &amp; Custom Production.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link href="/" className="hover:text-[#262220] transition-colors">
              Home
            </Link>
            <span className="text-[#d6cec2]">•</span>
            <Link href="/projects" className="hover:text-[#262220] transition-colors">
              Projects
            </Link>
            <span className="text-[#d6cec2]">•</span>
            <Link
              href="/projects/chibi-papercraft-japan"
              className="hover:text-[#262220] transition-colors"
            >
              Chibi Japan
            </Link>
            <span className="text-[#d6cec2]">•</span>
            <Link
              href="/projects/modular-characters-pack"
              className="hover:text-[#262220] transition-colors"
            >
              Modular Characters
            </Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#ece5da]">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#262220] transition-colors flex items-center gap-1"
              >
                <ExternalLinkIcon id={item.id} className="w-3.5 h-3.5" />
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#9c9188]">
              Stores:
            </span>
            {STORE_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#262220] transition-colors font-semibold"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
