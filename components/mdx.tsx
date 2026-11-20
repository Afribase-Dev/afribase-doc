import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { TypeTable } from 'fumadocs-ui/components/type-table';
import type { MDXComponents } from 'mdx/types';
import type { ReactNode } from 'react';

function Badge({ children, tone = 'beta' }: { children: ReactNode; tone?: 'beta' | 'new' }) {
  const cls =
    tone === 'beta'
      ? 'border-amber-500/40 text-amber-600 dark:text-amber-400'
      : 'border-fd-primary/40 text-fd-primary';
  return (
    <span className={`not-prose ml-1 inline-block rounded-md border px-1.5 py-0.5 align-middle text-xs font-medium uppercase tracking-wide ${cls}`}>
      {children}
    </span>
  );
}

function Endpoint({ method, path }: { method: string; path: string }) {
  return (
    <div className="not-prose my-3 flex items-center gap-2 overflow-x-auto rounded-lg border bg-fd-card px-3 py-2 font-mono text-sm">
      <span className="rounded bg-fd-primary/15 px-1.5 py-0.5 text-xs font-semibold text-fd-primary">{method}</span>
      <span className="whitespace-nowrap">{path}</span>
    </div>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Tab,
    Tabs,
    Step,
    Steps,
    Accordion,
    Accordions,
    TypeTable,
    Badge,
    Endpoint,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
