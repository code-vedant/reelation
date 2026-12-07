"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Video, Upload, User } from "lucide-react";

interface ReelLayoutProps {
  children: ReactNode;
}

export default function ReelLayout({ children }: ReelLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="w-screen h-screen flex flex-col items-center">
      {/* Page Content */}
      <div className="flex-grow w-full overflow-y-auto p-4">
        {children}
      </div>

      {/* Fixed Bottom Navigation */}
      <nav className="w-full bg-primary text-text fixed bottom-0 flex justify-around py-3 shadow-lg">
        
        <Link
          href="/upload"
          className={`flex items-center gap-1 px-4 py-2 rounded-md transition ${
            pathname === "/upload" ? "bg-secondary text-white" : "text-subtext hover:text-white"
          }`}
        >
          <Upload className="w-6 h-6" />
          <span className="text-sm">Upload</span>
        </Link>
        <Link
          href="/reels"
          className={`flex items-center gap-1 px-4 py-2 rounded-md transition ${
            pathname === "/reels" ? "bg-secondary text-white" : "text-subtext hover:text-white"
          }`}
        >
          <Video className="w-6 h-6" />
          <span className="text-sm">Watch</span>
        </Link>
        <Link
          href="/profile"
          className={`flex items-center gap-1 px-4 py-2 rounded-md transition ${
            pathname === "/profile" ? "bg-secondary text-white" : "text-subtext hover:text-white"
          }`}
        >
          <User className="w-6 h-6" />
          <span className="text-sm">Profile</span>
        </Link>
      </nav>
    </div>
  );
}
