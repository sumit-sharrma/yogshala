export default function SiteFooter() {
  return (
    <footer className="bg-surface border-t border-hairline">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-ink-faint">
          © {new Date().getFullYear()} Sthiram Yoga Shala. All rights reserved.
        </p>
        <p className="text-sm text-ink-faint">
          Understand Your Body. Move With Purpose. Live With Ease.
        </p>
      </div>
    </footer>
  );
}
