interface PageLayoutProps {
  title: string;
  children?: React.ReactNode;
  className?: string;
}

export function PageLayout({ title, children, className = "" }: PageLayoutProps) {
  return (
    <main className={`min-h-screen py-12 ${className}`.trim()}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold tracking-tight">{title}</h1>
        <div className="prose prose-lg max-w-none">
          {children ?? <p className="text-zinc-600 dark:text-zinc-400">Content coming soon.</p>}
        </div>
      </div>
    </main>
  );
}
