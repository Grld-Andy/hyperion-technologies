import { Check } from 'lucide-react';

export function CheckList({ heading, items }: { heading?: string; items: readonly string[] }) {
  return (
    <div>
      {heading ? <h2 className="h3">{heading}</h2> : null}
      <ul className="checks">
        {items.map((item) => (
          <li key={item}>
            <Check size={18} strokeWidth={2.5} aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
