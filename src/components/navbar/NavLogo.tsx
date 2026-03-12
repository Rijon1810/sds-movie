import Link from "next/link";
import { Film } from "lucide-react";

export default function NavLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 text-white font-bold text-xl group"
      aria-label="SDS Movies home"
    >
      <span className="p-1.5 bg-red-600 rounded-lg group-hover:bg-red-500 transition-colors">
        <Film size={18} aria-hidden="true" />
      </span>
      <span className="tracking-tight">
        SDS<span className="text-red-500">Movies</span>
      </span>
    </Link>
  );
}
