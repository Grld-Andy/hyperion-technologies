import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { whatsAppLink } from '../../constants/site';
import { WhatsAppIcon } from '../brand/WhatsAppIcon';

type Tone = 'gold' | 'blue' | 'line' | 'light';

/** Internal link styled as a button. */
export function ActionLink({ to, tone = 'line', children }: { to: string; tone?: Tone; children: ReactNode }) {
  return (
    <Link to={to} className={`btn btn-${tone}`}>
      {children}
    </Link>
  );
}

/** The site's primary action: WhatsApp with the message already typed. */
export function WhatsAppAction({
  message,
  children = 'Message us on WhatsApp',
  tone = 'gold',
}: {
  message?: string;
  children?: ReactNode;
  tone?: Tone;
}) {
  return (
    <a href={whatsAppLink(message)} target="_blank" rel="noopener noreferrer" className={`btn btn-${tone}`}>
      <WhatsAppIcon />
      {children}
    </a>
  );
}
