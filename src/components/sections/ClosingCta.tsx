import { site } from '../../constants/site';
import { Shape } from '../brand/Shape';
import { WhatsAppAction } from '../ui/Action';

export function ClosingCta() {
  return (
    <section className="closing">
      <div className="wrap closing-in">
        <div>
          <h2 className="h1">Ready to get certified?</h2>
          <p className="lead">Talk to an advisor about the right track for you.</p>
          <div className="actions">
            <WhatsAppAction tone="blue" />
            <a className="btn btn-line" href={`tel:${site.contact.phone}`}>
              Call {site.contact.phone}
            </a>
          </div>
        </div>
        <div className="closing-tiles" aria-hidden>
          <Shape kind="arch" tone="navy" />
          <Shape kind="quarter" tone="blue" />
          <Shape kind="trace" tone="blue" />
          <Shape kind="hex" tone="navy" />
        </div>
      </div>
    </section>
  );
}
