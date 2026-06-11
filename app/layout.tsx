import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hiruni & Kavindu | Wedding Invitation",
  description: "You are invited to join us for our wedding celebration on 12th December 2026.",
  openGraph: {
    title: "Hiruni & Kavindu's Wedding",
    description: "Please join us to celebrate our special day!",
    url: "https://your-site-url.com", // මෙතනට උඹේ සයිට් එකේ ලින්ක් එක දාපන්
    siteName: "Wedding Invitation",
    images: [
      {
        url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200", // මෙතනට ලස්සන invitation photo එකක් දාන්න
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hiruni & Kavindu's Wedding",
    description: "Join us for our wedding celebration!",
    images: ["https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}