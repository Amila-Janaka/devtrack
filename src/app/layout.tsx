import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Dev Track App",
  description: "For Job Related Solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <nav className="bg-white border-b px-8 py-4 shadow-sm flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-teal-600">
            DevTrack
          </Link>
          <div className="space-x-4">
            <Link href="/" className="text-gray-600 hover:text-black">
              Dashboard
            </Link>
            {/* We will build the Add Job page later, but let's add the link now */}
            <span className="text-gray-600 cursor-not-allowed">Add Job</span>
          </div>
        </nav>
        <div className="max-w-5xl mx-auto mt-8">
          {children}
        </div>
      </body>
    </html>
  );
}
