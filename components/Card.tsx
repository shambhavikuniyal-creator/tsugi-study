interface CardProps {
  title: string;
  description: string;
  tag?: string;
}

export default function Card({ title, description, tag }: CardProps) {
  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-4">
      {tag ? (
        <span className="inline-block rounded bg-neutral-100 px-2 py-0.5 text-xs text-neutral-700">
          {tag}
        </span>
      ) : null}
      <h2 className="mt-2 text-base font-semibold text-neutral-900">{title}</h2>
      <p className="mt-1 text-sm text-neutral-600">{description}</p>
    </div>
  );
}