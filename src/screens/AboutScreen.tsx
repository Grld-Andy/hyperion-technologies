import aboutStory from '../assets/about-story.webp';
import { ClosingCta } from '../components/sections/ClosingCta';
import { ActionLink } from '../components/ui/Action';
import { PageBanner } from '../components/ui/PageBanner';
import { iconMap } from '../constants/icons';
import { routes } from '../constants/navigation';
import { site } from '../constants/site';
import { values } from '../constants/values';

export function AboutScreen() {
  return (
    <>
      <PageBanner title={site.name} description={site.description} />

      <section className="section">
        <div className="wrap story">
          <img src={aboutStory} alt="A computer training room with rows of workstations" width={936} height={624} />
          <div>
            <h2 className="h2">Built to bridge classroom theory and IT careers</h2>
            <p>
              Hyperion Technologies was founded to close a real gap: talented students and professionals who
              understood IT concepts on paper but lacked the hands-on, certification-aligned training to translate
              that knowledge into a career.
            </p>
            <p>
              Today, we combine professional Cisco and CompTIA certification training with a full suite of IT
              services, giving students a practical, real-world environment to learn in, and giving businesses a
              dependable local technology partner.
            </p>
            <ActionLink to={routes.team} tone="blue">
              Meet the team
            </ActionLink>
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2 className="h2">Mission, vision, and values</h2>
          <dl className="values">
            {values.map((value) => {
              const Icon = iconMap[value.icon];
              return (
                <div key={value.title}>
                  <dt className="h3">
                    <Icon size={30} strokeWidth={1.75} aria-hidden />
                    {value.title}
                  </dt>
                  <dd>{value.text}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
