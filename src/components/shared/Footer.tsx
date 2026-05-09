import Link from "next/link";
import { Camera, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import Container from "@/components/shared/Container";
import { COMPANY, NAV_LINKS, WHATSAPP_URL } from "@/lib/constants";

const footerLinks = [
  ...NAV_LINKS,
  { label: "Home", href: "/" },
] as const;

const developerEmail = "alamp22786@gmail.com";
const developerWhatsappUrl =
  "https://wa.me/917004115575?text=Hello%20Parvez%20Alam%2C%20I%20want%20to%20connect%20for%20web%20development%20or%20design.";

export default function Footer() {
  return (
    <footer className="border-t border-luxury-muted/80 bg-[#111111] text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr_0.9fr]">
          <div>
            <p className="font-heading text-3xl font-semibold">
              {COMPANY.name}
            </p>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/62">
              {COMPANY.tagline}
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-luxury-gold hover:text-luxury-gold"
              >
                <MessageCircle className="size-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-luxury-gold hover:text-luxury-gold"
              >
                <Camera className="size-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/62 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <address className="space-y-4 text-sm not-italic text-white/62">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-luxury-gold" />
              <span>{COMPANY.address}</span>
            </p>
            <p className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-luxury-gold" />
              <a href={`tel:${COMPANY.phoneDisplay.replaceAll(" ", "")}`}>
                {COMPANY.phoneDisplay}
              </a>
            </p>
            <p className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-luxury-gold" />
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </p>
            <p className="pt-2 text-xs uppercase tracking-[0.22em] text-white/38">
              {COMPANY.serviceArea}
            </p>
          </address>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright {new Date().getFullYear()} {COMPANY.name}. All rights
            reserved.
          </p>
          <div className="flex flex-col gap-2 sm:items-end">
            <p>Luxury residential and boutique commercial interiors.</p>
            <p className="text-[0.68rem] uppercase tracking-[0.22em] text-white/32">
              Website developed by{" "}
              <a
                href={`mailto:${developerEmail}`}
                className="text-white/48 transition hover:text-luxury-gold"
              >
                Parvez Alam
              </a>
            </p>
            <a
              href={developerWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[0.68rem] uppercase tracking-[0.22em] text-white/32 transition hover:text-luxury-gold"
            >
              Web dev / design enquiries
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
