import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp, FaFacebook } from "react-icons/fa";
import { siteConfig, whatsappLink } from "@/lib/siteConfig";

const quickLinks = [
  { name: "প্রোডাক্ট", href: "/#products" },
  { name: "আমাদের সম্পর্কে", href: "/#about" },
  { name: "কাস্টমার রিভিউ", href: "/#testimonials" },
  { name: "অর্ডার ট্র্যাক", href: "/track-order" },
  { name: "যোগাযোগ", href: "/#contact" },
];

const otherProjects = [
  { name: "Vaizans Tech — ভাইজানস টেক", href: "https://vaizanstech.com/" },
  { name: "Vaizans Group — ভাইজানস গ্রুপ", href: "https://www.vaizans.com" },
];

const heading = "font-display text-lg font-bold text-white mb-4";
const link = "hover:text-white transition";

export default function Footer() {
  return (
    <footer className="bg-forest text-[#E8F0E6]">
      <div className="container mx-auto px-4 md:px-6 pt-12 pb-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="self-start bg-white rounded-2xl px-4 py-3">
            <img src="/logo.png" alt="Vaizans Organic" className="h-16 w-auto" />
          </Link>
          <p className="text-[15px] leading-7 max-w-sm">
            বিশ্বাস, স্বাদ ও স্বাস্থ্য একসাথে পৌঁছে দিতে আমরা অঙ্গীকারবদ্ধ।
            খেজুরের গুড়, ঘি, মধু আর সরিষার তেল — সরাসরি গাছি ও কৃষকের কাছ থেকে।
          </p>
        </div>

        <div>
          <h3 className={heading}>দ্রুত লিঙ্ক</h3>
          <ul className="flex flex-col gap-3 text-[15px]">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={heading}>অন্যান্য প্রকল্প</h3>
          <ul className="flex flex-col gap-3 text-[15px]">
            {otherProjects.map((p) => (
              <li key={p.href}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className={link}>
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={heading}>যোগাযোগ</h3>
          <ul className="flex flex-col gap-3 text-[15px]">
            <li>
              <a href={`tel:${siteConfig.phone.replace(/-/g, "")}`} className={`${link} flex items-center gap-2.5`}>
                <Phone size={18} /> {siteConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("আসসালামু আলাইকুম")}
                target="_blank"
                rel="noopener noreferrer"
                className={`${link} flex items-center gap-2.5`}
              >
                <FaWhatsapp size={18} /> WhatsApp: 01886-028011
              </a>
            </li>
            <li>
              <a href="mailto:vaizansgroup@gmail.com" className={`${link} flex items-center gap-2.5`}>
                <Mail size={18} /> vaizansgroup@gmail.com
              </a>
            </li>
            {siteConfig.facebook && (
              <li>
                <a
                  href={siteConfig.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${link} flex items-center gap-2.5`}
                >
                  <FaFacebook size={18} /> Facebook পেজ
                </a>
              </li>
            )}
            <li className="flex items-center gap-2.5">
              <MapPin size={18} /> ঢাকা, বাংলাদেশ · সারা দেশে হোম ডেলিভারি
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#3A6646]">
        <p className="container mx-auto px-4 md:px-6 py-5 text-sm text-[#C9D8C5]">
          © {new Date().getFullYear()} Vaizans Organic. সর্বস্বত্ব সংরক্ষিত।
        </p>
      </div>
    </footer>
  );
}
