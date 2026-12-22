import Image from "next/image";
import Link from "next/link";
import { Facebook, Mail, MessageCircle, Phone } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_FACEBOOK,
  CONTACT_PHONE,
  CONTACT_WHATSAPP,
  FOOTER_QUICK_LINKS,
  FOOTER_TAGLINE,
} from "@/constants/footerContent";
import { BranchListItem, FacebookLink, FooterBranch, notoSans } from "@/components/footer/shared";
import FooterOrderPicker, { FooterOrderBranch } from "@/components/footer/FooterOrderPicker";

const headingClass = `font-semibold mb-3 text-sm sm:text-base ${notoSans.className}`;

interface FooterDesktopProps {
  branches: FooterBranch[];
  orderBranches: FooterOrderBranch[];
}

// Four-column footer shown from the md breakpoint up
export default function FooterDesktop({ branches, orderBranches }: FooterDesktopProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-2 md:gap-0 mb-6">
      <div className="hidden md:flex flex-col space-y-4 md:pr-6 lg:pr-8">
        <Image src="/images/Logo-white.png" alt="LOGO" width={160} height={36} className="w-32 h-auto" />

        <p className={`${notoSans.className} text-sm text-white/90`}>{FOOTER_TAGLINE}</p>

        <div className="text-xs space-y-3">
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-white/80 flex-shrink-0" strokeWidth={1.5} fill="currentColor" />
            <a href={CONTACT_PHONE.href} className={`text-white/80 ${notoSans.className}`}>
              {CONTACT_PHONE.label}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <MessageCircle className="w-4 h-4 text-white/80 flex-shrink-0" strokeWidth={1.5} />
            <a
              href={CONTACT_WHATSAPP.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-white/80 transition-colors hover:text-gold-soft ${notoSans.className}`}
            >
              {CONTACT_WHATSAPP.label}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-white/80 flex-shrink-0" />
            <a href={CONTACT_EMAIL.href} className={`text-white/80 ${notoSans.className}`}>
              {CONTACT_EMAIL.label}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Facebook className="w-4 h-4 text-white/80 flex-shrink-0" strokeWidth={1.5} fill="currentColor" />
            <a
              href={CONTACT_FACEBOOK.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-white/80 transition-colors hover:text-gold-soft ${notoSans.className}`}
            >
              {CONTACT_FACEBOOK.label}
            </a>
          </div>
        </div>

        <div className="flex gap-3 mt-2">
          <FacebookLink className="w-9 h-9 rounded-full border border-white/80 flex items-center justify-center text-white/90 hover:bg-white/20 transition-colors" />
        </div>
      </div>

      <div className="hidden md:flex flex-col md:pr-6 lg:pr-8">
        <h4 className={headingClass}>Branches</h4>
        <ul className="space-y-2 text-xs sm:text-sm">
          {branches.map((branch) => (
            <BranchListItem key={branch.name} branch={branch} />
          ))}
        </ul>
      </div>

      <div className="hidden md:flex flex-col md:pr-6 lg:pr-8">
        <h4 className={headingClass}>Quick Links</h4>
        <ul className="space-y-2 text-xs sm:text-sm">
          {FOOTER_QUICK_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`text-white/90 hover:text-white transition-colors ${notoSans.className}`}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="hidden md:flex flex-col col-span-2 md:col-span-1 border-t md:border-t-0 border-white/20 pt-4 md:pt-0 md:pl-0">
        <h4 className={headingClass}>Order Now</h4>
        <FooterOrderPicker
          branches={orderBranches}
          className="max-w-[200px]"
          buttonsClassName="flex flex-col gap-2.5"
        />
      </div>
    </div>
  );
}
