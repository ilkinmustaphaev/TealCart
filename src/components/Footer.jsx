export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex gap-5">
          <a href="#" className="transition hover:text-brand-600">Privacy</a>
          <a href="#" className="transition hover:text-brand-600">Terms</a>
          <a href="#" className="transition hover:text-brand-600">Support</a>
        </div>
        <p>© {new Date().getFullYear()} TealCart. All rights reserved.</p>
      </div>
    </footer>
  );
}
