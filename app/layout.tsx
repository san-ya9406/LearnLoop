import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";

export const metadata: Metadata = {
  title: "LearnLoop | Academic Portal",
  description: "Academic Portal for RGPV Students",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex bg-[#f8fafc] min-h-screen text-slate-900 antialiased overflow-hidden">
        
        {/* Left Navigation */}
        <Sidebar />
        
        {/* Main Right Area */}
        <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
          <TopBar />
          <main className="flex-1 overflow-y-auto overflow-x-hidden relative">
            {children}
          </main>
        </div>

      </body>
    </html>
  );
}