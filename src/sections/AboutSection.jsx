"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-6 space-y-8">

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-4xl font-bold text-green-900 text-center"
                >
                    আমাদের সম্পর্কে
                </motion.h2>

                {/* Intro Paragraph */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-green-800 text-lg md:text-xl leading-relaxed"
                >
                    আমরা বিক্রি করি খাঁটি অর্গানিক ঘি, যা দুধ থেকে তৈরি এবং সম্পূর্ণ ভেজালমুক্ত।
                    এছাড়াও, আমরা নদীর তাজা ইলিশ প্রি-অর্ডার সার্ভিস দিয়ে থাকি।
                    বিশ্বাস, স্বাদ ও স্বাস্থ্য একসাথে পৌঁছে দিতে আমরা অঙ্গীকারবদ্ধ।
                </motion.p>

                {/* Key Highlights */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 text-green-700"
                >
                    <p>✅ ১০০% খাঁটি ও প্রাকৃতিক পদ্ধতিতে তৈরি ঘি</p>
                    <p>✅ নদী থেকে সরাসরি আহরণ করা ইলিশ</p>
                    <p>✅ ফেনী ও মিরপুরে হোম ডেলিভারি সুবিধা</p>
                    <p>✅ সীমিত স্টক, তাই দ্রুত অর্ডার করুন</p>
                    <p>✅ স্বাস্থ্যকর খাদ্যাভ্যাস গড়ে তোলা আমাদের লক্ষ্য</p>
                    <p>✅ দেশি মুরগী , খাঁটি সরিষার তেল এবং প্রাকৃতিক মাছ সরবরাহ</p>
                </motion.div>

                {/* Closing Paragraph */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-green-800 text-lg md:text-xl leading-relaxed"
                >
                    আমাদের উদ্দেশ্য হলো আপনার ঘরে ঘরে ১০০% খাঁটি ও নিরাপদ পণ্য পৌঁছে দেওয়া এবং সুস্থ জীবনযাপন নিশ্চিত করা।
                    আপনার সুস্থ জীবনই আমাদের অনুপ্রেরণা। ❤️
                </motion.p>

            </div>
        </section>
    );
}
