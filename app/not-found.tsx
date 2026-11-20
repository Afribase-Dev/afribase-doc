import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';

export default function NotFound() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
        <p className="font-mono text-sm text-fd-primary">404</p>
        <h1 className="text-3xl font-semibold">Page not found</h1>
        <p className="max-w-md text-fd-muted-foreground">
          This page does not exist or has moved. Try the search (press <kbd>⌘K</kbd> or <kbd>Ctrl K</kbd>) or start from the docs home.
        </p>
        <div className="flex gap-3">
          <Link href="/docs" className="rounded-lg bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground">
            Docs home
          </Link>
          <Link href="/docs/getting-started/quickstart" className="rounded-lg border px-4 py-2 text-sm font-medium">
            Quickstart
          </Link>
        </div>
      </main>
    </HomeLayout>
  );
}
