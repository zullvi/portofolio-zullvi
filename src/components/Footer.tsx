import type { NavItem } from "@/types/portfolio";

interface FooterProps {
  fullName: string;
  role: string;
  navItems: NavItem[];
}

export function Footer({ fullName, role, navItems }: FooterProps) {
  return (
    <footer className="border-t border-slate-800 bg-[#0B1120] text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-white">
            {fullName}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {role}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-sky-300"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
