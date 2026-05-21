import { APP_VERSION } from "~/lib/appVersion";

export function AppFooter() {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white/80">
      <div className="mx-auto flex max-w-5xl items-center justify-center px-4 py-3">
        <p className="text-xs text-neutral-500">
          Mytask · version {APP_VERSION}
        </p>
      </div>
    </footer>
  );
}
