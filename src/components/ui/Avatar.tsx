export function Avatar({ name }: { name: string }) {
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return (
    <div className="grid aspect-[4/5] w-full place-items-center bg-gradient-to-br from-navy-800 to-navy-950" role="img" aria-label={`Foto ${name} (placeholder)`}>
      <span className="font-serif text-5xl text-gold-400">{initials}</span>
    </div>
  );
}
