import Image from "next/image";
import { Facebook, Mail, MessageCircle, Phone } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_FACEBOOK,
  CONTACT_PHONE,
  CONTACT_WHATSAPP,
  FOOTER_TAGLINE,
} from "@/constants/footerContent";
import { BranchListItem, FacebookLink, FooterBranch, notoSans } from "@/components/footer/shared";
import FooterOrderPicker, { FooterOrderBranch } from "@/components/footer/FooterOrderPicker";

function ContactRow({ icon, href, label, external = false }: { icon: React.ReactNode; href: string; label: string; external?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 text-xs justify-start w-full">
      <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">{icon}</div>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`text-white/80 ${notoSans.className}`}
      >
        {label}
      </a>
    </div>
  );
}

// Stacked footer shown below the md breakpoint
export default function FooterMobile({
  branches,
  orderBranches,
}: {
  branches: FooterBranch[];
  orderBranches: FooterOrderBranch[];
}) {
  return (
    <>
      <div className="flex flex-col md:hidden mb-8 border-b border-white/20 pb-6 items-center">
        <div className="mb-5">
          <Image src="/images/Logo-white.png" alt="LOGO" width={140} height={40} className="w-32 h-auto" />
        </div>

        <p className={`${notoSans.className} mb-5 text-center text-xs leading-relaxed text-ivory/80`}>
          {FOOTER_TAGLINE}
        </p>

        <div className="mb-5 space-y-2 flex flex-col items-center">
          <ContactRow
            icon={<Phone className="w-3 h-3 text-white/90" strokeWidth={2} />}
            href={CONTACT_PHONE.href}
            label={CONTACT_PHONE.label}
          />
          <ContactRow
            icon={<MessageCircle className="w-3 h-3 text-white/90" strokeWidth={2} />}
            href={CONTACT_WHATSAPP.href}
            label={CONTACT_WHATSAPP.label}
            external
          />
          <ContactRow
            icon={<Mail className="w-3 h-3 text-white/90" strokeWidth={2} />}
            href={CONTACT_EMAIL.href}
            label={CONTACT_EMAIL.label}
          />
          <ContactRow
            icon={<Facebook className="w-3 h-3 text-white/90" strokeWidth={2} />}
            href={CONTACT_FACEBOOK.href}
            label={CONTACT_FACEBOOK.label}
            external
          />
        </div>

        <div className="flex gap-5 justify-center">
          <FacebookLink className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-white/80 hover:bg-white/20 hover:border-white/60 transition-all duration-200" />
        </div>
      </div>

      <div className="flex flex-col md:hidden mb-8 border-b border-white/20 pb-6 items-center">
        <h4 className={`font-semibold mb-3 text-sm ${notoSans.className}`}>Branches</h4>
        {/* Two columns: the first three branches, then the rest */}
        <div className="flex gap-10 w-full justify-center">
          {[branches.slice(0, 3), branches.slice(3)].map((column, index) => (
            <div key={index}>
              <ul className="space-y-2 text-xs">
                {column.map((branch) => (
                  <BranchListItem key={branch.name} branch={branch} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:hidden pb-2 items-center">
        <h4 className={`font-semibold mb-3 text-sm ${notoSans.className}`}>Order Now</h4>
        <FooterOrderPicker
          branches={orderBranches}
          className="w-full max-w-sm"
          buttonsClassName="grid grid-cols-2 gap-3"
        />
      </div>
    </>
  );
}
