type Props = {
  id: string;
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  dark?: boolean;
};

export function SectionHeading({ id, eyebrow, title, children, dark = false }: Props) {
  return (
    <div className="max-w-2xl">
      <p className={`eyebrow ${dark ? "text-cedar-300" : "text-cedar-700"}`}>{eyebrow}</p>
      <h2 id={id} className="mt-3 font-display text-4xl leading-none font-bold uppercase sm:text-5xl">
        {title}
      </h2>
      {children && <p className={`mt-4 text-lg ${dark ? "text-stone-200" : "text-stone-700"}`}>{children}</p>}
    </div>
  );
}
