type SectionHeadingProps = {
  title: string;
  highlight?: string;
  description: string;
};

export default function SectionHeading({
  title,
  highlight,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">
      <h2 className="text-4xl font-bold tracking-tight text-white lg:text-5xl">
        {title}{" "}
        {highlight && (
          <span className="text-violet-400">{highlight}</span>
        )}
      </h2>

      <p className="mt-5 text-lg leading-8 text-zinc-400">
        {description}
      </p>
    </div>
  );
}