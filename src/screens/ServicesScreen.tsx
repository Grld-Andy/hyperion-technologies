import { ClosingCta } from '../components/sections/ClosingCta';
import { ServiceRows } from '../components/sections/ServiceRows';
import { WhatsAppAction } from '../components/ui/Action';
import { PageBanner } from '../components/ui/PageBanner';
import { services } from '../constants/services';

export function ServicesScreen() {
  return (
    <>
      <PageBanner
        title="Full-spectrum IT services"
        description="Certification training is our specialty, but our team supports the everyday technology needs of individuals, businesses, and schools."
        shapes={[
          ['hex', 'gold'],
          ['half', 'blue'],
          ['trace', 'pale'],
          ['arch', 'blue'],
          ['quarter', 'pale'],
          ['hex', 'blue'],
        ]}
      >
        <div className="actions">
          <WhatsAppAction message="Hello Hyperion, I'd like to ask about your IT services.">
            Ask about a service
          </WhatsAppAction>
        </div>
      </PageBanner>
      <section className="section">
        <div className="wrap">
          <ServiceRows services={services} detailed />
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
