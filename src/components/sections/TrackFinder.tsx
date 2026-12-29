import { useState } from 'react';
import { getCertification } from '../../constants/certifications';
import { routes } from '../../constants/navigation';
import { startingPoints, type StartingPoint } from '../../constants/trackFinder';
import { ActionLink, WhatsAppAction } from '../ui/Action';

function Answer({ point, shown }: { point: StartingPoint; shown: boolean }) {
  const cert = getCertification(point.slug);
  if (!cert) return null;

  return (
    <div className={shown ? 'finder-panel is-on' : 'finder-panel'} inert={!shown}>
      <p className="finder-start">Start with</p>
      <p className="finder-name">{cert.shortName}</p>
      <p className="finder-why">{point.reason}</p>
      <dl className="facts">
        <div>
          <dt>Duration</dt>
          <dd>{cert.duration}</dd>
        </div>
        <div>
          <dt>Level</dt>
          <dd>{cert.level}</dd>
        </div>
        <div>
          <dt>Exams</dt>
          <dd>{cert.examInfo.examCodes.length}</dd>
        </div>
      </dl>
      <div className="actions">
        <WhatsAppAction
          tone="blue"
          message={`Hello Hyperion, I'm interested in ${cert.shortName}. My starting point: "${point.label}". When is the next intake?`}
        >
          Ask about {cert.shortName}
        </WhatsAppAction>
        <ActionLink to={routes.certificationDetail(cert.slug)}>Course details</ActionLink>
      </div>
    </div>
  );
}

export function TrackFinder() {
  const [active, setActive] = useState(0);

  return (
    <section className="finder" id="find-your-track">
      <div className="wrap finder-in">
        <fieldset className="finder-ask">
          <legend className="h2">Where are you starting from?</legend>
          <div className="finder-options">
            <span className="finder-pill" style={{ transform: `translateY(${active * 100}%)` }} aria-hidden />
            {startingPoints.map((point, i) => (
              <label key={point.id} className={i === active ? 'is-on' : ''}>
                <input type="radio" name="starting-point" checked={i === active} onChange={() => setActive(i)} />
                {point.label}
              </label>
            ))}
          </div>
        </fieldset>

        {/* Every answer shares one grid cell, so the card never changes height. */}
        <div className="finder-card">
          {startingPoints.map((point, i) => (
            <Answer key={point.id} point={point} shown={i === active} />
          ))}
        </div>
        <p className="sr-only" role="status">
          Recommended: {getCertification(startingPoints[active].slug)?.name}
        </p>
      </div>
    </section>
  );
}
