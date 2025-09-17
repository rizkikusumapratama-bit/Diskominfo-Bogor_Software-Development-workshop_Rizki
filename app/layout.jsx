import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Layanan Publik",
  description: "Sistem Layanan Publik Mobile Responsive",
  icons: {
    icon: "/image/icon.png",
    shortcut: "/image/icon.png",
    apple: "/image/icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/public/image/icon.png" />
        <link rel="apple-touch-icon" href="/public/image/icon.png" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
