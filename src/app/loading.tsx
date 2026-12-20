export default function Loading() {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="Memuat halaman"
      className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-20 sm:px-8 lg:px-12"
    >
      <span className="sr-only">Memuat...</span>
      <div className="space-y-8">
        <div className="h-12 w-72 animate-pulse rounded-sm bg-muted" />
        <div className="aspect-[16/9] w-full animate-pulse rounded-sm bg-muted" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="aspect-[4/3] animate-pulse rounded-sm bg-muted" />
          <div className="aspect-[4/3] animate-pulse rounded-sm bg-muted" />
        </div>
      </div>
    </main>
  );
}
