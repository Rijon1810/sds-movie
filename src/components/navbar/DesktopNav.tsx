import Link from "next/link";
import { LucideIcon } from "lucide-react";
import clsx from "clsx";

interface NavLink {
  href: string;
  label: string;
  icon: LucideIcon;
}

interface DesktopNavProps {
  links: NavLink[];
  pathname: string;
}

export default function DesktopNav({ links, pathname }: DesktopNavProps) {
  return (
    <div className="hidden md:flex items-center gap-1">
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className={clsx(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
            pathname === href
              ? "bg-white/10 text-white"
              : "text-gray-400 hover:text-white hover:bg-white/5",
          )}
        >
          <Icon size={16} aria-hidden="true" />
          {label}
        </Link>
      ))}
    </div>
  );
}
