import { clients } from '@/data/content';

export default function ClientMarquee() {
  const row = [...clients, ...clients, ...clients, ...clients];
  return (
    <div className="marquee-group mask-fade-x relative overflow-hidden">
      <div className="animate-marquee flex w-max items-center gap-20 pr-20">
        {row.map((client, i) => (
          <img
            key={`${client.name}-${i}`}
            src={client.logo}
            alt={client.name}
            className="h-14 w-auto shrink-0 opacity-50 brightness-0 invert transition hover:opacity-100 hover:brightness-100 hover:invert-0"
          />
        ))}
      </div>
    </div>
  );
}
