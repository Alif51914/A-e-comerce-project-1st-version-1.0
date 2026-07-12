export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] py-8 xs:py-10 md:py-12">
      <div className="container mx-auto px-3 xs:px-4 max-w-4xl">
        <h1 className="text-xl xs:text-2xl md:text-3xl font-bold text-[#D4AF37] mb-4 xs:mb-6">প্রাইভেসি পলিসি</h1>

        <div className="space-y-4 xs:space-y-6 text-[#C0C0C0] text-sm xs:text-base">
          <section className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-4 xs:p-6">
            <h2 className="text-lg xs:text-xl font-semibold text-[#D4AF37] mb-2 xs:mb-3">১. তথ্য সংগ্রহ</h2>
            <p className="text-[#888888] text-xs xs:text-sm">আমরা আপনার নাম, ইমেইল, ফোন নম্বর এবং ঠিকানা সংগ্রহ করি শুধুমাত্র অর্ডার প্রক্রিয়াকরণের জন্য।</p>
          </section>

          <section className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-4 xs:p-6">
            <h2 className="text-lg xs:text-xl font-semibold text-[#D4AF37] mb-2 xs:mb-3">২. তথ্যের ব্যবহার</h2>
            <p className="text-[#888888] text-xs xs:text-sm">আপনার তথ্য শুধুমাত্র অর্ডার ডেলিভারি এবং যোগাযোগের জন্য ব্যবহার করা হয়।</p>
          </section>

          <section className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-4 xs:p-6">
            <h2 className="text-lg xs:text-xl font-semibold text-[#D4AF37] mb-2 xs:mb-3">৩. তথ্য সুরক্ষা</h2>
            <p className="text-[#888888] text-xs xs:text-sm">আমরা আপনার ব্যক্তিগত তথ্য সুরক্ষিত রাখতে সর্বোচ্চ ব্যবস্থা গ্রহণ করি।</p>
          </section>
        </div>
      </div>
    </div>
  );
}