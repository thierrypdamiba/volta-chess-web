import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Volta Chess",
  description: "Search & retrieval chess engine — benchmarks and replay",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 min-h-screen">
        <nav className="border-b border-gray-800 px-6 py-3 flex gap-6 items-center">
          <a href="/" className="font-bold text-lg">Volta Chess</a>
          <a href="/benchmarks" className="text-gray-400 hover:text-white">Benchmarks</a>
          <a href="/games" className="text-gray-400 hover:text-white">Games</a>
        </nav>
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
