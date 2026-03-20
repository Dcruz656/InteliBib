import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/constants";
import { Facebook, Youtube } from "lucide-react";
import { VisitorCounter } from "@/components/visitor-counter";
import { CopyrightNotice } from "@/components/copyright-notice";

// Custom X Icon SVG
const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...props}
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 7.184L18.901 1.153zm-1.65 19.57h2.61l-10.5-12.035H8.88l10.871 12.035z" />
    </svg>
  );

export function Footer() {
  return (
    <footer className="bg-uacj-blue text-white">
      <div className="bg-uacj-gold h-1 w-full" />
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-2xl font-bold">
              UACJ
              <span className="block text-sm font-normal">
                UNIVERSIDAD AUTÓNOMA DE CIUDAD JUÁREZ
              </span>
            </h2>
            <div className="mt-4">
              <p className="font-semibold">Visítanos en:</p>
              <div className="flex space-x-4 mt-2">
                <Link href="#" aria-label="Facebook">
                  <Facebook className="h-6 w-6" />
                </Link>
                <Link href="#" aria-label="YouTube">
                  <Youtube className="h-6 w-6" />
                </Link>
                <Link href="#" aria-label="X">
                  <XIcon className="h-6 w-6" />
                </Link>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-uacj-gold">Sobre Nosotros</h3>
            <ul className="mt-2 space-y-2">
              {FOOTER_LINKS.about.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:underline"
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gray-700 pt-4 sm:flex-row">
          <CopyrightNotice />
          <div className="flex-1 flex justify-center">
            <VisitorCounter />
          </div>
          <div className="flex-1" />
        </div>
      </div>
    </footer>
  );
}
