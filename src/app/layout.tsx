import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import QueryProvider from "@/components/QueryProvider";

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
            <Link href="/add-job" className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors">
              Add Job
            </Link>
          </div>
        </nav>
        <QueryProvider>
          <div className="max-w-5xl mx-auto mt-8">
            {children}
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}
