import "./globals.css";
import { Providers } from "@/components/Providers";
import BackgroundMusic from "@/components/BackgroundMusic";

export const metadata = {
  metadataBase: new URL("https://eldarwish.co"),
  title: "عطارة الدرويش",
  description: "أفضل الأعشاب والتوابل والمنتجات الطبيعية. شحن لكل محافظات مصر.",
  openGraph: {
    title: "عطارة الدرويش",
    description: "أعشاب وتوابل ومنتجات طبيعية. شحن لكل محافظات مصر.",
    url: "https://eldarwish.co",
    siteName: "عطارة الدرويش",
    locale: "ar_EG",
    type: "website",
    images: [{ url: "/shop.jpg", alt: "عطارة الدرويش" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "عطارة الدرويش",
    description: "أعشاب وتوابل ومنتجات طبيعية. شحن لكل محافظات مصر.",
    images: ["/shop.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        <Providers>
          <BackgroundMusic />
          {children}
        </Providers>
      </body>
    </html>
  );
}
