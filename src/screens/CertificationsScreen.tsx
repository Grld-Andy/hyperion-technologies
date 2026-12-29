import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CourseGrid } from '../components/sections/CourseGrid';
import { TrackFinder } from '../components/sections/TrackFinder';
import { PageBanner } from '../components/ui/PageBanner';
import { certGroupCopy, certifications } from '../constants/certifications';
import { routes } from '../constants/navigation';

export type CertGroup = 'all' | 'cisco' | 'comptia';

const tabs: Array<{ group: CertGroup; label: string; to: string }> = [
  { group: 'all', label: 'All tracks', to: routes.certifications },
  { group: 'cisco', label: 'Cisco', to: routes.ciscoTraining },
  { group: 'comptia', label: 'CompTIA', to: routes.comptiaTraining },
];

/**
 * Serves three routes that differ only by vendor filter and banner copy:
 * `/certifications`, `/cisco-training`, `/comptia-training`.
 */
export function CertificationsScreen({ group = 'all' }: { group?: CertGroup }) {
  const copy = certGroupCopy[group];
  const visible = useMemo(() => {
    if (group === 'cisco') return certifications.filter((c) => c.vendor === 'Cisco');
    if (group === 'comptia') return certifications.filter((c) => c.vendor === 'CompTIA');
    return certifications;
  }, [group]);

  return (
    <>
      <PageBanner title={copy.title} description={copy.description} />
      <section className="section">
        <div className="wrap">
          <nav className="chips" aria-label="Filter tracks by vendor">
            {tabs.map((tab) => (
              <Link key={tab.group} to={tab.to} aria-current={tab.group === group ? 'page' : undefined}>
                {tab.label}
              </Link>
            ))}
          </nav>
          <CourseGrid courses={visible} />
        </div>
      </section>
      <TrackFinder />
    </>
  );
}
