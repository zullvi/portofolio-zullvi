import type { NavItem } from "@/types/portfolio";

interface FooterProps {
  fullName: string;
  role: string;
  navItems: NavItem[];
}

export function Footer({ fullName, role, navItems }: FooterProps) {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-50/80">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-slate-900">
            {fullName}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {role} • Universitas Wahid Hasyim
          </p>
        </div>

        <nav aria-label="Navigasi footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-xs font-medium text-slate-600 transition-colors hover:text-blue-600"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
