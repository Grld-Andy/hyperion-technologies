import founderPortrait from '../assets/team/Michael Quarshie.jpeg';
import { ClosingCta } from '../components/sections/ClosingCta';
import { TeamGrid } from '../components/sections/TeamGrid';
import { CheckList } from '../components/ui/CheckList';
import { founder, founderCertificates, founderEducation } from '../constants/founder';

export function TeamScreen() {
  return (
    <>
      <section className="banner founder">
        <div className="wrap founder-in">
          <div>
            <h1 className="display">{founder.name}</h1>
            <p className="lead">{founder.role}</p>
          </div>
          <div className="founder-photo">
            <img src={founderPortrait} alt={`${founder.name}, founder`} width={914} height={1072} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap founder-body">
          <div>
            {founder.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="cert-overview">
                {paragraph}
              </p>
            ))}
            <CheckList heading="Professional experience" items={founder.experience} />
            <p className="note">{founder.curriculaNote}</p>
          </div>
          <div>
            <CheckList heading="Professional certifications" items={founderCertificates.map((c) => c.label)} />
            <h2 className="h3">Education</h2>
            <dl className="edu">
              {founderEducation.map((entry) => (
                <div key={entry.credential}>
                  <dt>{entry.credential}</dt>
                  <dd>{entry.school}</dd>
                </div>
              ))}
              <div>
                <dt>Nationality</dt>
                <dd>{founder.nationality}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <div className="head">
            <h2 className="h2">Meet the team</h2>
          </div>
          <TeamGrid />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
