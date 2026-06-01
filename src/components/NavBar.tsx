import { ImageDown, LayoutGrid, Swords } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

import { cn } from '@/lib/utils';

const navItems = [
  { to: '/', label: '主菜单', icon: LayoutGrid },
  { to: '/battle', label: '开始对战', icon: Swords },
  { to: '/assets', label: '素材库', icon: ImageDown },
];

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-amber-200/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link className="font-display text-xl tracking-[0.3em] text-amber-200" to="/">
          ASTRA SANCTUM
        </Link>
        <nav className="flex flex-wrap items-center gap-3">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              className={({ isActive }) =>
                cn(
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition',
                  isActive
                    ? 'border-amber-300/60 bg-amber-200/10 text-amber-100 shadow-[0_0_25px_rgba(245,200,120,0.15)]'
                    : 'border-white/10 bg-white/5 text-slate-200 hover:border-sky-300/40 hover:bg-sky-200/10 hover:text-white',
                )
              }
              to={to}
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
