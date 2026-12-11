export default function AnnouncementBanner() {
  return (
    <div className="bg-[#492B6F] text-white text-center text-sm sm:text-base font-medium px-4 py-4 leading-relaxed shadow-sm">
      <div className="max-w-4xl mx-auto">
        <p className="inline-flex items-center gap-1.5 text-lg sm:text-xl font-bold text-purple-200 bg-purple-200/10 border-2 border-purple-200 px-5 py-1 mb-3">
          SCaLE 2026 Has Concluded
        </p>
        <p className="text-white/90">
          We thank all our delegates, speakers, and partners for making it a success.
        </p>
        <p className="text-white/90">
          We look forward to welcoming you to SCaLE 2027, taking place <span className="font-bold text-purple-200 bg-purple-200/10 px-1.5 py-0.5">25 - 26 November 2027</span>. See you there!
        </p>
      </div>
    </div>
  );
}
