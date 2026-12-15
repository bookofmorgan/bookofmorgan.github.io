export function Quote({
  children,
  attribution,
}: {
  children: React.ReactNode;
  attribution?: string;
}) {
  return (
    <figure className="my-12 max-w-[68ch] border-l-2 border-accent pl-6">
      <blockquote className="font-serif italic text-[24px] md:text-[28px] leading-snug text-text">
        {children}
      </blockquote>
      {attribution && (
        <figcaption className="label mt-4 flex items-center gap-2">
          <span className="text-accent">·</span>
          <span>{attribution}</span>
        </figcaption>
      )}
    </figure>
  );
}
