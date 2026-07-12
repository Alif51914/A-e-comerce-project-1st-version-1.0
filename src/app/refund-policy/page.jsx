export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] py-8 xs:py-10 md:py-12">
      <div className="container mx-auto px-3 xs:px-4 max-w-4xl">
        <h1 className="text-xl xs:text-2xl md:text-3xl font-bold text-[#D4AF37] mb-4 xs:mb-6">রিফান্ড এবং রিটার্ন পলিসি</h1>

        <div className="space-y-4 xs:space-y-6 text-[#C0C0C0] text-sm xs:text-base">
          <section className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-4 xs:p-6">
            <h2 className="text-lg xs:text-xl font-semibold text-[#D4AF37] mb-2 xs:mb-3">১. রিটার্ন পলিসি</h2>
            <p className="text-[#888888] text-xs xs:text-sm">আপনি পণ্য دریافت করার ৭ দিনের মধ্যে রিটার্ন করতে পারবেন। পণ্য অবশ্যই অরিজিনাল কন্ডিশনে থাকতে হবে।</p>
          </section>

          <section className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-4 xs:p-6">
            <h2 className="text-lg xs:text-xl font-semibold text-[#D4AF37] mb-2 xs:mb-3">২. রিফান্ড প্রক্রিয়া</h2>
            <p className="text-[#888888] text-xs xs:text-sm">রিটার্ন অনুমোদিত হওয়ার পর ৫-৭ কার্যদিবসের মধ্যে আপনার টাকা ফেরত দেওয়া হবে।</p>
          </section>

          <section className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-4 xs:p-6">
            <h2 className="text-lg xs:text-xl font-semibold text-[#D4AF37] mb-2 xs:mb-3">৩. যোগাযোগ</h2>
            <p className="text-[#888888] text-xs xs:text-sm">যেকোনো প্রশ্নে যোগাযোগ করুন: <a href="mailto:info@Arij.com" className="text-[#D4AF37] hover:text-[#F4D03F] transition-colors">info@Arij.com</a></p>
          </section>
        </div>
      </div>
    </div>
  );
}