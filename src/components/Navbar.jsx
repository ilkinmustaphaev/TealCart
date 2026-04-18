const links = ["Shop", "About", "Contact"];

function CartIcon() {
  return (
    <div className="relative rounded-full border border-slate-200 bg-white p-2 shadow-sm">
      <svg
        className="h-6 w-6 text-slate-700"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.2 6h12.4M10 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" />
      </svg>
      <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-500 px-1 text-xs font-bold text-white">
        3
      </span>
    </div>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-lg font-bold text-white">
            T
          </div>
          <span className="text-xl font-bold text-slate-900">TealCart</span>
        </div>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link}>
              <a href="#" className="text-sm font-medium text-slate-600 transition hover:text-brand-600">
                {link}
              </a>
            </li>
          ))}
        </ul>

        <CartIcon />
      </nav>
    </header>
  );
}
