import { Truck, Banknote, Sprout, ShieldCheck } from "lucide-react";

const items = [
  { icon: Truck, title: "সারা দেশে ডেলিভারি", text: "আপনার ঠিকানায় হোম ডেলিভারি" },
  { icon: Banknote, title: "ক্যাশ অন ডেলিভারি", text: "পণ্য হাতে পেয়ে টাকা দিন" },
  { icon: Sprout, title: "সরাসরি গাছি ও কৃষক থেকে", text: "মাঝে কোনো দালাল নেই" },
  { icon: ShieldCheck, title: "১০০% ভেজালমুক্ত", text: "কোনো কেমিক্যাল বা মিশ্রণ নেই" },
];

// Desktop and tablet only; phones get the short free-delivery note instead
export default function TrustStrip() {
  return (
    <section aria-label="কেন আমাদের থেকে কিনবেন" className="hidden sm:block bg-cream">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-8">
        <div className="bg-white border border-line rounded-[20px] px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
          {items.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-11 h-11 flex-none rounded-xl bg-leaf flex items-center justify-center">
                <Icon className="text-forest" size={22} strokeWidth={1.8} />
              </div>
              <div>
                <p className="font-bold text-forest text-[15px] leading-snug">{title}</p>
                <p className="text-[13px] text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
