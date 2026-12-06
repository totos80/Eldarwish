import Link from "next/link";

const WHATSAPP_URL = "https://wa.me/201553939342";

export default function Hero() {
  return (
    <section className="mx-auto mt-5 w-full max-w-7xl px-3 sm:px-5 lg:px-8">
      <div className="grid overflow-hidden rounded-3xl bg-[#0e2a1e] shadow-[0_24px_60px_rgba(11,31,22,0.3)] lg:min-h-[470px] lg:grid-cols-[1.05fr_1fr]">

        {/* لوحة الكلام */}
        <div className="relative flex flex-col justify-center bg-[radial-gradient(120%_120%_at_100%_0%,#1b4633_0%,#0e2a1e_55%,#0a2016_100%)] px-6 py-8 lg:px-12 lg:py-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_100%_0%,rgba(212,162,76,0.18),transparent_70%)]" />

          <span className="relative z-10 mb-4 inline-flex self-start rounded-full border border-amber-300/45 bg-amber-300/10 px-4 py-1.5 text-[11px] tracking-[0.25em] text-amber-200 lg:mb-5 lg:text-xs">
            الأقرب إليك
          </span>

          <h1 className="relative z-10 text-[28px] font-extrabold leading-[1.4] text-[#fdf8ec] lg:text-[38px] lg:leading-[1.34]">
            <span className="block">عطارة الدرويش - السويس</span>
            <span className="block text-[#f0cd85]">أفضل منتجات و أحسن أسعار</span>
          </h1>

          <p className="relative z-10 mt-3 max-w-md text-sm leading-[1.8] text-[#bfd4c6] lg:mt-4 lg:text-base lg:leading-[1.85]">
            بنطحن الطحينة وزبدة الفول السوداني قدامك. اطلب على واتساب في دقيقة، والتوصيل داخل السويس.
          </p>

          <div className="relative z-10 mt-5 flex flex-wrap gap-2.5 lg:mt-7 lg:gap-3">
            <Link
              href="/products"
              className="flex-1 rounded-2xl bg-gradient-to-b from-[#e6bb6d] to-[#c9963c] px-5 py-3.5 text-center text-sm font-extrabold text-[#20180a] shadow-[0_10px_26px_rgba(201,150,60,0.32)] transition hover:brightness-105 lg:flex-none lg:px-8 lg:text-[15px]"
            >
              تصفح المنتجات
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-2xl border border-amber-300/50 bg-white/[0.07] px-5 py-3.5 text-center text-sm font-bold text-[#f3dda6] transition hover:bg-white/[0.12] lg:flex-none lg:px-6 lg:text-[15px]"
            >
              اطلب على واتساب
            </a>
          </div>

          <div className="relative z-10 mt-6 hidden gap-5 text-xs text-[#a9c2b3] lg:flex">
            <span>✓ جودة مختارة</span>
            <span>✓ طحن قدامك</span>
            <span>✓ توصيل داخل السويس</span>
          </div>
        </div>

        {/* صورة المحل */}
        <div className="relative order-first h-[300px] overflow-hidden lg:order-none lg:h-auto">
          <img
            src="/shop.jpg"
            alt="محل عطارة الدرويش في السويس"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e2a1e]/85 via-transparent to-transparent lg:bg-gradient-to-l lg:from-[#0e2a1e]/55 lg:via-transparent lg:to-transparent" />
        </div>
      </div>
    </section>
  );
}
