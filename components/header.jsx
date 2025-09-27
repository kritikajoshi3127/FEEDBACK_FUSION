// Clerk disabled for local frontend-only run
import { LayoutDashboard, LogOut, PenBox } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
// import { checkUser } from "@/lib/checkUser";

const Header = async () => {
  return (
    <div className="fixed top-0 w-full bg-gradient-to-r from-white to-blue-50 z-10 border-b border-blue-100 shadow-lg">
      {/* <nav className="container mx-auto  py-4 flex items-center justify-between"> */}
      <nav className="px-0 sm:px-4 md:px-8 py-4 flex items-center justify-between w-full max-w-screen-2xl mx-auto">
        <Link href="/">
          <Image
            src={"/logo4.png"}
            alt="Feedback Fusion logo"
            height={60}
            width={1000}
            className="h-14 w-auto object-contain"
          />
        </Link>
        <div className="flex items-center space-x-4">
          <Link
            href="/dashboard"
            className="mr-2 text-gray-600 hover:text-blue-600 flex items-center gap-2 transition-all hover:scale-105"
          >
            <Button variant="outline" className="mr-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition-all">
              <LayoutDashboard size={18} />
              <span className="hidden md:inline">Dashboard</span>
            </Button>
          </Link>
          <Link href="/dashboard/feedback">
            <Button className="mr-2 flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition-all hover:scale-105 shadow-lg">
              <PenBox size={18} />
              <span className="hidden md:inline">Give Feedback</span>
            </Button>
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default Header;
