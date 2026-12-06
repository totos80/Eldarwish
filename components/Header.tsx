"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CardContext";
import { useState, useEffect } from "react";
import FloatingCartButton from "@/components/FloatingCartButton";
import { products } from "@/data/products";

const WHATSAPP_URL = "https://wa.me/201553939342";

const CATEGORIES = Array.from(new Set(products.map((p) => p.category)));

function normalizeArabic(text: string) {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ـ/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.55 3.75 1.5 5.28L2 22l5.02-1.66a9.8 9.8 0 0 0 5.02 1.38c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2Zm5.7 13.9c-.24.68-1.4 1.3-1.94 1.35-.54.05-1.02.24-3.44-.72-2.9-1.14-4.72-4.14-4.86-4.34-.14-.2-1.14-1.5-1.14-2.86 0-1.36.72-2.02.98-2.3.26-.28.56-.35.75-.35h.54c.17 0 .4-.03.62.48.24.56.8 1.94.87 2.08.07.14.12.3.02.5-.1.2-.15.32-.3.5-.14.17-.3.38-.43.51-.14.14-.29.3-.12.58.17.28.75 1.23 1.6 2 1.1.98 2.03 1.28 2.31 1.42.28.14.44.12.6-.07.17-.2.7-.82.88-1.1.19-.28.37-.23.62-.14.25.09 1.6.75 1.87.89.28.14.46.2.53.32.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export default function Header() {
  const { items, total } = useCart();

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const normalizedSearch = normalizeArabic(search);

  const searchResults =
    normalizedSearch.length > 0
      ? products
          .filter((product) => {
            const name = normalizeArabic(product.name);
            const category = normalizeArabic(product.category);

            return (
              name.includes(normalizedSearch) ||
              category.includes(normalizedSearch)
            );
          })
          .slice(0, 8)
      : [];

  const openSearch = () => {
    setSearchOpen(true);
    setCartOpen(false);
  };

  const openCart = () => {
    setCartOpen(true);
    setSearchOpen(false);
  };

  const openCategory = (category: string) => {
    setSearch(category);
    setSearchOpen(true);
    setCartOpen(false);
  };

  return (
    <>
      {/* الشريط العلوي */}
      <div className="bg-[#0b1f16] text-[#e7cf9b]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-3 py-2 text-[11px] sm:text-xs">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c9a24a]" />
            توصيل داخل السويس
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c9a24a]" />
            بنطحن قدامك
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c9a24a]" />
            اطلب على واتساب في دقيقة
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-[9998] border-b border-amber-200/25 bg-[#17392a]/95 shadow-xl backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-3 py-2.5 sm:px-5 lg:flex-nowrap lg:gap-5 lg:px-8">

          {/* الاسم */}
          <Link
            href="/"
            aria-label="الرئيسية - عطارة الدرويش"
            onClick={() => {
              setSearchOpen(false);
              setCartOpen(false);
            }}
            className="group flex shrink-0 items-center gap-3"
          >
            <span className="h-9 w-[2px] bg-gradient-to-b from-transparent via-amber-400 to-transparent" />
            <span className="flex flex-col leading-tight">
              <span className="text-[17px] font-extrabold text-amber-100 transition group-hover:text-amber-200 lg:text-xl">
                عطارة الدَرْويش
              </span>
              <span className="mt-0.5 text-[9px] tracking-[0.3em] text-emerald-200/60 lg:text-[10.5px]">
                الأقرب إليك
              </span>
            </span>
          </Link>

          {/* خانة البحث للكمبيوتر */}
          <button
            type="button"
            onClick={openSearch}
            className="mx-4 hidden max-w-[520px] flex-1 items-center gap-2.5 rounded-full border border-amber-200/30 bg-white/[0.07] px-4 py-2.5 text-right text-sm text-emerald-100/60 transition hover:border-amber-300/50 hover:bg-white/[0.1] lg:flex"
          >
            <Search size={18} className="text-emerald-200/60" />
            <span className="flex-1">دوّر على بهار، عشب، أو حاجة معيّنة</span>
          </button>

          {/* الأزرار */}
          <div className="flex shrink-0 items-center gap-2">

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-gradient-to-b from-[#25945e] to-[#1b7048] px-3 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/30 transition hover:brightness-110 lg:px-4"
            >
              <WhatsAppIcon />
              <span className="hidden lg:inline">اطلب على واتساب</span>
            </a>

            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/25 text-amber-100 transition hover:bg-amber-100/10 lg:hidden"
              aria-label="بحث"
              type="button"
              onClick={openSearch}
            >
              <Search size={20} />
            </button>

            <button
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/25 text-amber-100 transition hover:bg-amber-100/10"
              aria-label="سلة المشتريات"
              type="button"
              onClick={openCart}
            >
              <ShoppingBag size={20} />

              {isMounted && items.length > 0 && (
                <span className="absolute -left-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-[#183b2a]">
                  {items.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* الأقسام */}
        <nav className="mx-auto hidden max-w-7xl items-center gap-5 overflow-x-auto px-3 pb-2.5 text-[13px] text-emerald-100/70 sm:px-5 lg:flex lg:px-8">
          <Link href="/products" className="shrink-0 font-bold text-amber-200 transition hover:text-amber-100">
            الكل
          </Link>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => openCategory(category)}
              className="shrink-0 transition hover:text-amber-100"
            >
              {category}
            </button>
          ))}
        </nav>
      </header>

      {/* Search Box */}
      {searchOpen && (
        <div className="border-t border-amber-100/10 bg-[#123021] px-3 py-3 shadow-2xl">
          <div className="mx-auto max-w-3xl">
            <div className="relative">

              <Search
                size={20}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-200/60"
              />

              <input
                autoFocus
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ابحث عن صنف..."
                className="w-full rounded-xl border border-amber-200/20 bg-white/10 py-3 pl-12 pr-12 text-right text-sm text-white outline-none placeholder:text-amber-100/50 focus:border-amber-300/60"
              />

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSearchOpen(false);
                }}
                className="absolute left-3 top-1/2 flex -translate-y-1/2 items-center justify-center text-amber-100/70 transition hover:text-white"
                aria-label="إغلاق البحث"
              >
                <X size={20} />
              </button>
            </div>

            {normalizedSearch.length > 0 && (
              <div className="mt-2 overflow-hidden rounded-xl border border-amber-200/10 bg-[#f8f1df] shadow-2xl">
                {searchResults.length > 0 ? (
                  <div className="max-h-[420px] overflow-y-auto">
                    {searchResults.map((product) => (
                      <Link
                        key={product.id}
                        href={"/products/" + product.slug}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearch("");
                        }}
                        className="flex items-center gap-3 border-b border-[#183b2a]/10 p-3 text-right transition last:border-b-0 hover:bg-[#efe4cc]"
                      >
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-bold text-[#183b2a]">
                            {product.name}
                          </div>

                          <div className="mt-1 text-xs text-[#183b2a]/60">
                            {product.category}
                          </div>

                          <div className="mt-1 text-sm font-bold text-amber-700">
                            {product.price} جنيه
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="p-5 text-center text-sm font-semibold text-[#183b2a]/70">
                    مفيش أصناف مطابقة للبحث
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-[10000]">
          <button
            type="button"
            aria-label="إغلاق السلة"
            className="absolute inset-0 bg-black/50"
            onClick={() => setCartOpen(false)}
          />

          <div className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-[#f8f1df] p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between border-b border-[#183b2a]/15 pb-4">
              <h2 className="text-xl font-bold text-[#183b2a]">
                سلة المشتريات
              </h2>

              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#183b2a] text-white"
                aria-label="إغلاق"
              >
                <X size={20} />
              </button>
            </div>

            {!isMounted || items.length === 0 ? (
              <div className="py-16 text-center">
                <ShoppingBag
                  size={42}
                  className="mx-auto mb-4 text-[#183b2a]/40"
                />

                <p className="font-semibold text-[#183b2a]/70">
                  السلة فاضية
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#183b2a]/10 bg-white p-3"
                  >
                    <div className="font-bold text-[#183b2a]">
                      {item.name}
                    </div>

                    <div className="mt-1 text-sm text-[#183b2a]/60">
                      الكمية: {item.quantity}
                    </div>

                    <div className="mt-1 font-bold text-amber-700">
                      {item.price} جنيه
                    </div>
                  </div>
                ))}

                <div className="mt-5 border-t border-[#183b2a]/15 pt-4">
                  <div className="flex items-center justify-between text-lg font-bold text-[#183b2a]">
                    <span>الإجمالي</span>
                    <span>{total} جنيه</span>
                  </div>

                  <Link
                    href="/cart"
                    onClick={() => setCartOpen(false)}
                    className="mt-4 block rounded-xl bg-[#183b2a] px-4 py-3 text-center font-bold text-amber-100 transition hover:bg-[#24543c]"
                  >
                    عرض السلة وإتمام الطلب
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {isMounted && <FloatingCartButton />}
    </>
  );
}
