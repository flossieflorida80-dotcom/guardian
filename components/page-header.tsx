export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-12">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>}
        <h1 className="text-balance text-3xl font-extrabold md:text-5xl">{title}</h1>
        {intro && <p className="max-w-2xl text-pretty leading-relaxed text-primary-foreground/80">{intro}</p>}
      </div>
    </div>
  )
}
