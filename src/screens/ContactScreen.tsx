import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../components/brand/WhatsAppIcon';
import { PageBanner } from '../components/ui/PageBanner';
import { certifications } from '../constants/certifications';
import { site, whatsAppLink } from '../constants/site';

export function ContactScreen() {
  const [sentLink, setSentLink] = useState<string | null>(null);

  // There is no backend, so the form writes the WhatsApp message for the visitor.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    const link = whatsAppLink(
      [
        `Hello Hyperion, my name is ${field('name')}.`,
        field('program') && `I'm interested in: ${field('program')}.`,
        field('message'),
      ]
        .filter(Boolean)
        .join('\n'),
    );
    window.open(link, '_blank', 'noopener,noreferrer');
    setSentLink(link);
  };

  return (
    <>
      <PageBanner
        title="Talk to an advisor"
        description="Questions about a certification track or a service request, reach out and we'll get back to you."
        shapes={[
          ['quarter', 'blue'],
          ['hex', 'gold'],
          ['arch', 'blue'],
          ['half', 'pale'],
          ['trace', 'blue'],
          ['quarter', 'pale'],
        ]}
      />
      <section className="section">
        <div className="wrap contact">
          <form onSubmit={onSubmit}>
            <h2 className="h3">Write your message</h2>
            <p className="note">This opens WhatsApp with your message ready. You press send.</p>
            <label htmlFor="contact-name">Full name</label>
            <input id="contact-name" name="name" required autoComplete="name" />
            <label htmlFor="contact-program">Program of interest</label>
            <select id="contact-program" name="program" defaultValue="">
              <option value="">Not sure yet</option>
              {certifications.map((cert) => (
                <option key={cert.slug}>{cert.shortName}</option>
              ))}
              <option>IT Services</option>
              <option>Something else</option>
            </select>
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows={5} placeholder="Tell us what you're looking for" />
            <button type="submit" className="btn btn-gold">
              <WhatsAppIcon />
              Continue in WhatsApp
            </button>
            <p role="status" className="note">
              {sentLink ? (
                <>
                  WhatsApp didn't open?{' '}
                  <a href={sentLink} target="_blank" rel="noopener noreferrer">
                    Open your message
                  </a>{' '}
                  or call {site.contact.phone}.
                </>
              ) : null}
            </p>
          </form>

          <div>
            <address>
              <p>
                <Phone size={22} aria-hidden />
                <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
              </p>
              <p>
                <Mail size={22} aria-hidden />
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </p>
              <p>
                <MapPin size={22} aria-hidden />
                <span>{site.contact.address}</span>
              </p>
              <p>
                <Clock size={22} aria-hidden />
                <span>
                  {site.contact.hours.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              </p>
            </address>
            <iframe
              title="Map of Hyperion Technologies in Weija, Accra"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.contact.address)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
