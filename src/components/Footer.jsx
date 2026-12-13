"use client";

import { LocateIcon, Mail, Map, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { FaLocationArrow, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const linkStyle =
    " cursor-pointer hover:text-green-600 font-medium transition";

  return (
    <footer className="bg-gradient-to-bl from-green-100 to-white text-green-900 py-10 pt-15 px-4">
      <div className="container mx-auto flex flex-wrap md:flex-nowrap justify-between gap-8">
        {/* Brand Info */}
        <div>
          <img
            className="rounded flex md:block md:mx-0 mx-auto  mb-4"
            src="/VaizanasOrganic.png"
            alt="VaizanasOrganic"
          />
          <h2 className="text-2xl font-bold mb-3">প্রাকৃতিক খাদ্য</h2>
          <p className="text-sm leading-6 max-w-lg">
            ১০০% বিশুদ্ধ ও অর্গানিক খাবার আপনার দোরগোড়ায় পৌঁছে দিচ্ছি। আমাদের
            পণ্যের মধ্যে আছে খেজুরের গুড়, ঘি, মধু, সরিষার তেল এবং আরও আসছে শিগগিরই।
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">দ্রুত লিঙ্ক</h3>
          <ul className="space-y-4 text-sm">
            <li>
              <Link href="/" className={linkStyle}>
                হোম
              </Link>
            </li>
            <li>
              <Link href="/#products" className={linkStyle}>
                পণ্যসমূহ
              </Link>
            </li>
            <li>
              <Link href="/#about" className={linkStyle}>
                আমাদের সম্পর্কে
              </Link>
            </li>
            <li>
              <Link href="/#testimonials" className={linkStyle}>
                কাস্টমার রিভিউ
              </Link>
            </li>
            <li>
              <Link href="/#contact" className={linkStyle}>
                যোগাযোগ
              </Link>
            </li>
          </ul>
        </div>

        {/* Other Businesses */}
        <div>
          <h3 className="text-xl font-semibold mb-3">অন্যান্য প্রকল্পসমূহ</h3>
          <ul className="flex flex-col gap-4 text-sm">
            <Link href="#" className={linkStyle}>
              <li>Vaizans Tech — ভাইজানস টেক</li>
            </Link>
            <Link href="#" className={linkStyle}>
              <li>Vaizans Mart — ভাইজানস মার্ট</li>
            </Link>
            <Link
              target="_blank"
              href="https://www.vaizans.com"
              className={linkStyle}
            >
              <li>Vaizans Group — ভাইজানস গ্রুপ</li>
            </Link>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xl font-semibold mb-3">যোগাযোগ</h3>
          <p className="text-md flex items-center gap-2">
            <MapPin /> ঢাকা, বাংলাদেশ
          </p>
          <p className="text-md flex items-center gap-2">
            <Phone /> +880 1636-263123
          </p>
          <p className="text-md flex items-center gap-2">
            <FaWhatsapp className="text-[25px]" /> +880 1886-028011
          </p>
          <p className="text-md flex items-center gap-2">
            <Mail /> vaizansgroup@gmail.com
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-green-700 mt-8 pt-4 text-center text-sm">
        <p>
          © {new Date().getFullYear()} প্রাকৃতিক খাদ্য. সর্বস্বত্ব সংরক্ষিত।
        </p>
      </div>
    </footer>
  );
}
