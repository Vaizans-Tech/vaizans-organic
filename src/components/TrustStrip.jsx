import { Truck, Banknote, Sprout, ShieldCheck } from "lucide-react";

const items = [
  {
    icon: Truck,
    title: "সারা দেশে ডেলিভারি",
    text: "আপনার ঠিকানায় হোম ডেলিভারি",
  },
  {
    icon: Banknote,
    title: "ক্যাশ অন ডেলিভারি",
    text: "পণ্য হাতে পেয়ে টাকা দিন",
  },
  {
    icon: Sprout,
    title: "সরাসরি গাছি ও কৃষক থেকে",
    text: "মাঝে কোনো দালাল নেই",
  },
  {
    icon: ShieldCheck,
    title: "১০০% ভেজালমুক্ত",
    text: "কোনো কেমিক্যাল বা মিশ্রণ নেই",
  },
];

export default function TrustStrip() {
  return (
    <section className="bg-cream"><div className="container mx-auto px-4 md:px-6 pb-12">
      <div className="bg-white border border-line rounded-2xl p-4 md:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3">
            <div className="w-11 h-11 md:w-12 md:h-12 flex-none rounded-xl bg-leaf flex items-center justify-center">
              <Icon className="text-forest" size={22} />
            </div>
            <div>
              <p className="font-bold text-forest text-sm md:text-base leading-snug">
                {title}
              </p>
              <p className="text-xs md:text-sm text-muted">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div></section>
  );
}
