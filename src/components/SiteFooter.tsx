import Link from "next/link";
import { Instagram, Youtube, Facebook } from "lucide-react";

const PinterestIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.42 7.63 11.16-.1-.94-.2-2.38.04-3.41.22-.93 1.4-5.95 1.4-5.95s-.36-.72-.36-1.78c0-1.66.96-2.9 2.18-2.9 1.03 0 1.53.77 1.53 1.69 0 1.03-.66 2.58-.99 4.01-.28 1.2.6 2.18 1.78 2.18 2.14 0 3.78-2.26 3.78-5.51 0-2.88-2.07-4.9-5.03-4.9-3.43 0-5.44 2.57-5.44 5.23 0 1.04.4 2.15.9 2.75.1.12.1.22.08.33-.1.38-.3 1.22-.34 1.39-.06.23-.18.28-.41.17-1.53-.71-2.48-2.94-2.48-4.73 0-3.85 2.8-7.39 8.07-7.39 4.24 0 7.53 3.02 7.53 7.05 0 4.21-2.65 7.6-6.34 7.6-1.24 0-2.4-.64-2.8-1.4 0 0-.61 2.33-.76 2.9-.27 1.05-1.02 2.37-1.52 3.17 1.12.35 2.32.54 3.56.54 6.63 0 12-5.37 12-12S18.63 0 12 0z" />
  </svg>
);

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#e6dfd5] bg-[#faf7f2] py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#7b716a] font-medium">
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
          <span className="text-[#d6cec2]">•</span>
          <a
            href="https://www.instagram.com/polyport_studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#262220] transition-colors flex items-center gap-1"
          >
            <Instagram className="w-3.5 h-3.5" />
            Instagram
          </a>
          <span className="text-[#d6cec2]">•</span>
          <a
            href="https://www.youtube.com/@PolyPort_studio"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#262220] transition-colors flex items-center gap-1"
          >
            <Youtube className="w-3.5 h-3.5" />
            YouTube
          </a>
          <span className="text-[#d6cec2]">•</span>
          <a
            href="https://www.pinterest.com/polyport_studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#262220] transition-colors flex items-center gap-1"
          >
            <PinterestIcon className="w-3.5 h-3.5 fill-current" />
            Pinterest
          </a>
          <span className="text-[#d6cec2]">•</span>
          <a
            href="https://www.facebook.com/people/Polyport-Studio/61590437253713/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#262220] transition-colors flex items-center gap-1"
          >
            <Facebook className="w-3.5 h-3.5" />
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
