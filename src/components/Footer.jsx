import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { FaWhatsapp, FaFacebook } from "react-icons/fa";
import { siteConfig, whatsappLink } from "@/lib/siteConfig";
import { DELIVERY, taka } from "@/lib/delivery";

const shopLinks = [
  { name: "সকল পণ্য", href: "/#products" },
  { name: "বেস্ট সেলার", href: "/#products" },
  { name: "কাস্টমার রিভিউ", href: "/#testimonials" },
  { name: "আমাদের গল্প", href: "/#about" },
];

const otherProjects = [
  { name: "Vaizans Tech", href: "https://vaizanstech.com/" },
  { name: "Vaizans Group", href: "https://www.vaizans.com" },
];

const heading = "font-display text-base font-bold text-white mb-1";
const link = "hover:text-white transition";

export default function Footer() {
  return (
    <footer className="bg-forest text-leaf">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-12 pb-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="flex flex-col gap-3.5">
          <Link href="/" className="self-start bg-white rounded-[14px] px-3.5 py-2">
            <img src="/logo.png" alt="Vaizans Organic" className="h-11 w-auto" />
          </Link>
          <p className="text-sm leading-relaxed max-w-sm">
            চুয়াডাঙ্গার খাঁটি খেজুরের গুড়, ঘি, ফুলের মধু আর ঘানি ভাঙা সরিষার তেল, সরাসরি গাছি ও
            কৃষকের কাছ থেকে।
          </p>
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <h3 className={heading}>কেনাকাটা</h3>
          {shopLinks.map((l) => (
            <Link key={l.name} href={l.href} className={link}>
              {l.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <h3 className={heading}>সাহায্য</h3>
          <Link href="/track-order" className={link}>
            অর্ডার ট্র্যাক করুন
          </Link>
          <p>
            ডেলিভারি: ঢাকায় {taka(DELIVERY.inside)} · ঢাকার বাইরে {taka(DELIVERY.outside)}
          </p>
          <p>{taka(DELIVERY.freeThreshold)}+ অর্ডারে ঢাকায় ফ্রি ডেলিভারি</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[13px] text-[#C9D8C5]">
            {otherProjects.map((p) => (
              <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className={link}>
                {p.name}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <h3 className={heading}>যোগাযোগ</h3>
          <a href={`tel:${siteConfig.phone.replace(/-/g, "")}`} className={`${link} flex items-center gap-2`}>
            <Phone size={16} /> {siteConfig.phone}
          </a>
          <a
            href={whatsappLink("আসসালামু আলাইকুম")}
            target="_blank"
            rel="noopener noreferrer"
            className={`${link} flex items-center gap-2`}
          >
            <FaWhatsapp size={16} /> WhatsApp: 01886-028011
          </a>
          <a href="mailto:vaizansgroup@gmail.com" className={`${link} flex items-center gap-2`}>
            <Mail size={16} /> vaizansgroup@gmail.com
          </a>
          {siteConfig.facebook && (
            <a
              href={siteConfig.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={`${link} flex items-center gap-2`}
            >
              <FaFacebook size={16} /> Facebook পেজ
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-forest-2">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-[13px]">
          <div className="flex items-center gap-2">
            <span>পেমেন্ট:</span>
            <span className="bg-white text-forest font-semibold px-2.5 py-1 rounded-lg">ক্যাশ অন ডেলিভারি</span>
          </div>
          <span className="text-[#C9D8C5]">© {new Date().getFullYear()} Vaizans Organic</span>
        </div>
      </div>
    </footer>
  );
}
