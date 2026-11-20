import Link from 'next/link';
import Image from 'next/image';
import {
  Bot,
  Database,
  Eye,
  FolderOpen,
  Globe,
  KeyRound,
  Radio,
  Rocket,
  Terminal,
  Zap,
} from 'lucide-react';

const products = [
  { title: 'Database', href: '/docs/guides/database', icon: Database, text: 'A Postgres database per project with a REST API, migrations and backups.' },
  { title: 'Auth', href: '/docs/guides/auth', icon: KeyRound, text: 'Email and password, magic links, phone OTP and OAuth sign-in.' },
  { title: 'Storage', href: '/docs/guides/storage', icon: FolderOpen, text: 'Buckets for files with public and signed URLs.' },
  { title: 'Realtime', href: '/docs/guides/realtime', icon: Radio, text: 'Broadcast, presence and Postgres change events over WebSockets.' },
  { title: 'Edge Functions', href: '/docs/guides/edge-functions', icon: Zap, text: 'Run server-side code next to your project.' },
  { title: 'Hosting & deploys', href: '/docs/guides/hosting', icon: Rocket, text: 'Deploy apps from git on the Mosi build engine.' },
  { title: 'Domains', href: '/docs/guides/domains', icon: Globe, text: 'Custom domains for your apps with automatic TLS.' },
  { title: 'Base1 AI builder', href: '/docs/guides/base1', icon: Bot, text: 'Describe an app and let Base1 build and deploy it.' },
  { title: 'Base1 Watch', href: '/docs/guides/watch', icon: Eye, text: 'Understand, observe and fix a live app, with your approval.' },
  { title: 'CLI', href: '/docs/guides/cli', icon: Terminal, text: 'Manage projects, apps and functions from the terminal.' },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-16 md:py-24">
      <section className="flex flex-col items-start gap-6">
        <Image src="/logo-mark.png" alt="Afribase" width={56} height={56} unoptimized />
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Build on <span className="text-fd-primary">Afribase</span>
        </h1>
        <p className="max-w-2xl text-lg text-fd-muted-foreground">
          Everything you need to ship a backend and host your app: Postgres, auth, storage, realtime, functions,
          deploys from git, and Base1, the AI builder.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/docs/getting-started/quickstart" className="rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground">
            Quickstart
          </Link>
          <Link href="/docs" className="rounded-lg border px-5 py-2.5 text-sm font-medium hover:bg-fd-accent">
            Browse the docs
          </Link>
          <Link href="/docs/api-reference" className="rounded-lg border px-5 py-2.5 text-sm font-medium hover:bg-fd-accent">
            API reference
          </Link>
        </div>
      </section>
      <section className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map(({ title, href, icon: Icon, text }) => (
          <Link key={href} href={href} className="group rounded-xl border bg-fd-card p-5 transition-colors hover:border-fd-primary/60">
            <Icon className="mb-3 size-5 text-fd-primary" />
            <h2 className="font-medium">{title}</h2>
            <p className="mt-1 text-sm text-fd-muted-foreground">{text}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
