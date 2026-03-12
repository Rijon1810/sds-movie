import Link from "next/link";

export default function NavLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 text-white font-bold text-xl group"
      aria-label="SDS Movies home"
    >
      <span className="tracking-tight">
        SDS<span className="text-red-500">Movies</span>
      </span>
    </Link>
  );
}
