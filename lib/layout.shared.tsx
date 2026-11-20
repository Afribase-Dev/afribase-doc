import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import Image from 'next/image';
import { dashboardUrl } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold">
          <Image src="/logo-mark.png" alt="" width={24} height={24} unoptimized />
          <span>Afribase</span>
          <span className="rounded-md border border-fd-primary/40 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-fd-primary">
            Docs
          </span>
        </span>
      ),
    },
    links: [
      { text: 'Docs', url: '/docs', active: 'nested-url' },
      { text: 'API reference', url: '/docs/api-reference', active: 'nested-url' },
      { text: 'Dashboard', url: dashboardUrl, external: true },
    ],
  };
}
