import Link from "next/link"

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center text-foreground">
      <div className="flex max-w-md flex-col items-center gap-4">
        <p className="font-mono text-sm text-muted-foreground">404</p>
        <h1 className="font-sans text-3xl font-semibold tracking-tight">Page not found</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          The page you requested does not exist or may have moved.
        </p>
        <Link
          href="/"
          className="rounded-full border border-border px-5 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          Return home
        </Link>
      </div>
    </main>
  )
}
