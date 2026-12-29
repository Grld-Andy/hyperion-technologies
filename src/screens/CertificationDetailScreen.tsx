import { ArrowLeft } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ActionLink, WhatsAppAction } from '../components/ui/Action';
import { CheckList } from '../components/ui/CheckList';
import { FaqList } from '../components/ui/FaqList';
import { getCertification } from '../constants/certifications';
import { routes } from '../constants/navigation';

export function CertificationDetailScreen() {
  const { slug } = useParams<{ slug: string }>();
  const cert = getCertification(slug);

  // Unknown slug falls back to the list rather than rendering an empty page.
  if (!cert) return <Navigate to={routes.certifications} replace />;

  const ask = `Hello Hyperion, I'm interested in ${cert.shortName}. When is the next intake and what does it cost?`;

  return (
    <>
      <section className="banner">
        <div className="wrap cert-banner">
          <div>
            <Link to={routes.certifications} className="back">
              <ArrowLeft size={18} aria-hidden />
              All certifications
            </Link>
            <h1 className="h1">{cert.name}</h1>
            <p className="lead">{cert.tagline}</p>
          </div>
          <div className={`cert-mark course-${cert.slug}`}>
            {cert.badge ? (
              <img src={cert.badge} alt={`${cert.shortName} badge`} />
            ) : (
              <span aria-hidden>{cert.shortName.split(' ')[0]}</span>
            )}
          </div>
        </div>
      </section>

      <div className="wrap cert">
        <div className="cert-main">
          <p className="cert-overview">{cert.overview}</p>

          <div className="cert-pair">
            <CheckList heading="Who should take this" items={cert.whoShouldTake} />
            <CheckList heading="Prerequisites" items={cert.prerequisites} />
          </div>

          <CheckList heading="Skills you'll learn" items={cert.skillsLearned} />

          {cert.blueprints.length > 0 ? (
            <section>
              <h2 className="h3">What the exam covers</h2>
              {cert.blueprints.map((blueprint) => {
                const heaviest = Math.max(...blueprint.domains.map((d) => d.weight));
                return (
                  <div key={blueprint.title} className="blueprint">
                    <h3 className="h4">{blueprint.title}</h3>
                    <p>{blueprint.details}</p>
                    <ul>
                      {blueprint.domains.map((domain) => (
                        <li key={domain.name}>
                          <span>{domain.name}</span>
                          <strong>{domain.weight}%</strong>
                          <i style={{ width: `${(domain.weight / heaviest) * 100}%` }} aria-hidden />
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </section>
          ) : null}

          <div className="cert-pair">
            <CheckList heading="Career opportunities" items={cert.careerOpportunities} />
            <CheckList heading="Prep tips" items={cert.prepTips} />
          </div>
          <p className="note">{cert.salaryInsight}</p>

          <section>
            <h2 className="h3">Questions about {cert.shortName}</h2>
            <FaqList items={cert.faqs} openFirst />
          </section>
        </div>

        <aside className="cert-side" aria-label="Exam information">
          <dl>
            <div>
              <dt>Duration</dt>
              <dd>{cert.duration}</dd>
            </div>
            <div>
              <dt>Level</dt>
              <dd>{cert.level}</dd>
            </div>
            <div>
              <dt>{cert.examInfo.examCodes.length > 1 ? 'Exams' : 'Exam'}</dt>
              {cert.examInfo.examCodes.map((code) => (
                <dd key={code}>{code}</dd>
              ))}
            </div>
            <div>
              <dt>Format</dt>
              <dd>{cert.examInfo.format}</dd>
            </div>
            <div>
              <dt>Delivered by</dt>
              <dd>{cert.examInfo.deliveredBy}</dd>
            </div>
          </dl>
          <p className="note">{cert.examInfo.note}</p>
          <WhatsAppAction message={ask}>Ask about {cert.shortName}</WhatsAppAction>
          <ActionLink to={routes.contact}>Contact an advisor</ActionLink>
        </aside>
      </div>
    </>
  );
}
