import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  description,
  dark,
  className,
}: {
  title: string;
  description?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 className={cn("text-3xl leading-tight sm:text-4xl", dark ? "text-white" : "text-navy-900")}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 text-lg", dark ? "text-navy-300" : "text-navy-700")}>{description}</p>
      )}
    </div>
  );
}
