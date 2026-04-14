import { Topic } from "@/lib/topics";

type TopicCardProps = {
  topic: Topic;
};

export default function TopicCard({ topic }: TopicCardProps) {
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="mb-2 inline-block rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600">
            {topic.category}
          </p>
          <h2 className="text-2xl font-bold text-zinc-900">{topic.name}</h2>
        </div>
      </div>

      <p className="mb-5 text-sm leading-6 text-zinc-600">{topic.description}</p>

      <div className="flex flex-wrap gap-2">
        {topic.links.map((link) => (
          <a
            key={`${topic.id}-${link.label}`}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
          >
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}