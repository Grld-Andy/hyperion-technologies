import aboutStory from '../assets/about-story.webp';
import { Shape } from '../components/brand/Shape';
import { ClosingCta } from '../components/sections/ClosingCta';
import { CourseGrid } from '../components/sections/CourseGrid';
import { ServiceRows } from '../components/sections/ServiceRows';
import { TrackFinder } from '../components/sections/TrackFinder';
import { ActionLink, WhatsAppAction } from '../components/ui/Action';
import { FaqList } from '../components/ui/FaqList';
import { certifications, certGroupCopy } from '../constants/certifications';
import { faqs } from '../constants/faq';
import { founder } from '../constants/founder';
import { heroPhotos } from '../constants/heroPhotos';
import { routes } from '../constants/navigation';
import { featuredServices } from '../constants/services';
import { TESTIMONIALS_ARE_REAL, testimonials } from '../constants/testimonials';
import { whyChooseUs } from '../constants/values';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <h1 className="display">Certified networks start with certified people.</h1>
        <p className="lead">
          Cisco and CompTIA certification training in Accra, from your first IT course to expert level.
        </p>
        <div className="actions">
          <WhatsAppAction />
          <a className="btn btn-line" href="#find-your-track">
            Find your track
          </a>
        </div>
      </div>

      <div className="mosaic">
        <div className="tile m-lead">
          <img {...heroPhotos.learning} fetchPriority="high" />
        </div>
        <Shape kind="arch" tone="gold" className="m-a" />
        <div className="tile m-b">
          <img {...heroPhotos.patchPanel} />
        </div>
        <div className="tile m-c">
          <img {...heroPhotos.rack} />
        </div>
        <Shape kind="trace" tone="navy" className="m-d" />
        <Shape kind="quarter" tone="blue" className="m-e" />
        <div className="tile m-f">
          <img {...heroPhotos.technician} />
        </div>
        <Shape kind="half" tone="pale" className="m-g" />
        <div className="tile m-h">
          <img {...heroPhotos.serverRoom} />
        </div>
      </div>
    </section>
  );
}

export function HomeScreen() {
  return (
    <>
      <Hero />
      <TrackFinder />

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">{certGroupCopy.all.title}</h2>
            <p className="lead">{certGroupCopy.all.description}</p>
          </div>
          <CourseGrid courses={certifications} />
        </div>
      </section>

      <section className="section why">
        <div className="wrap why-in">
          <div className="why-photo">
            <img src={aboutStory} alt="Training room with rows of computers" loading="lazy" />
          </div>
          <div>
            <h2 className="h2">Training built on real teaching experience, not a script</h2>
            <dl className="why-list">
              {whyChooseUs.map((item) => (
                <div key={item.title}>
                  <dt className="h4">{item.title}</dt>
                  <dd>{item.description}</dd>
                </div>
              ))}
            </dl>
            <ActionLink to={routes.team} tone="blue">
              Meet {founder.name}
            </ActionLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Full-spectrum IT services</h2>
            <p className="lead">
              Certification training is our specialty, but our team supports the everyday technology needs of
              individuals, businesses, and schools.
            </p>
          </div>
          <ServiceRows services={featuredServices} />
          <div className="after">
            <ActionLink to={routes.services}>See all services</ActionLink>
          </div>
        </div>
      </section>

      {TESTIMONIALS_ARE_REAL ? (
        <section className="section">
          <div className="wrap">
            <h2 className="h2">What students say</h2>
            <div className="quotes">
              {testimonials.map((t) => (
                <figure key={t.name}>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    {t.name}, {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section tint">
        <div className="wrap split">
          <div>
            <h2 className="h2">Questions people ask first</h2>
            <div className="after">
              <ActionLink to={routes.faq}>All questions</ActionLink>
            </div>
          </div>
          <FaqList items={faqs.slice(1, 6)} openFirst />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
