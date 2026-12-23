"use client";

import { motion } from "framer-motion";
import { Facebook, FacebookIcon, MessageCircleMore } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-24 bg-cream scroll-mt-28">
      <div className="container mx-auto max-w-4xl px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl md:text-4xl font-bold text-forest mb-6"
        >
          আমাদের সাথে যোগাযোগ করুন
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-green-800 mb-10"
        >
          আপনার অর্ডার বা যেকোনো প্রশ্নের জন্য আমাদের সাথে সরাসরি যোগাযোগ করুন।
          আমরা সবসময় প্রস্তুত আছি আপনার জন্য।
        </motion.p>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-green-900">
          <motion.a
            href={`tel:${siteConfig.phoneTel}`}
            target="_blank"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white shadow-md rounded-lg p-6"
          >
            <h3 className="font-semibold mb-2">📞 ফোন</h3>
            <p className="underline">{siteConfig.phone}</p>
          </motion.a>

          <motion.a
            href="https://wa.me/8801886028011"
            target="_blank"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white shadow-md rounded-lg p-6"
          >
            <h3 className="font-semibold flex items-center justify-center gap-2 mb-2">
              <MessageCircleMore className="text-green-500" /> WhatsApp
            </h3>
            <p className="text-green-700 underline text-center">
              এখনই মেসেজ করুন
            </p>
          </motion.a>

          <motion.a
            href="https://www.facebook.com/profile.php?id=61579273154496"
            target="_blank"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="bg-white shadow-md rounded-lg p-6 block hover:shadow-lg"
          >
            <h3 className="font-semibold flex items-center gap-2 justify-center mb-2">
              <FacebookIcon className="text-blue-600" />
              ফেসবুক ইনবক্স
            </h3>
            <p className="text-green-700 underline text-center">
              ইনবক্সে মেসেজ দিন
            </p>
          </motion.a>
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-12"
        >
          <a
            href="tel:01886028011"
            className="inline-block bg-green-800 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-700 transition"
          >
            এখনই কল করুন
          </a>
        </motion.div>
      </div>
    </section>
  );
}
