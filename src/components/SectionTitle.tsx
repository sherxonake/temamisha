export function SectionTitle({
  id,
  children,
  aside,
}: {
  id?: string;
  children: React.ReactNode;
  aside?: string;
}) {
  return (
    <div className="flex items-center gap-5">
      <h2 id={id} className="font-serif text-[30px] font-medium leading-none md:text-[34px]">
        {children}
      </h2>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
      {aside ? <span className="text-xs text-muted">{aside}</span> : null}
    </div>
  );
}
