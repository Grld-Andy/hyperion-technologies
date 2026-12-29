import { useId, useState } from 'react';
import { Plus } from 'lucide-react';

interface FaqListProps {
  items: ReadonlyArray<{ question: string; answer: string }>;
  openFirst?: boolean;
}

function FaqRow({ question, answer, startOpen }: { question: string; answer: string; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const id = useId();

  return (
    <div className={open ? 'faq is-open' : 'faq'}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
          {question}
          <Plus size={22} aria-hidden />
        </button>
      </h3>
      <div className="fold" id={id} inert={!open}>
        <div>
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function FaqList({ items, openFirst = false }: FaqListProps) {
  return (
    <div className="faqs">
      {items.map((item, i) => (
        <FaqRow key={item.question} {...item} startOpen={openFirst && i === 0} />
      ))}
    </div>
  );
}
