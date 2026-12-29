import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Certification } from '../../constants/certifications';
import { routes } from '../../constants/navigation';

/** Course tiles. Gold is CompTIA; blue deepening to navy is Cisco from Associate to Expert. */
export function CourseGrid({ courses }: { courses: Certification[] }) {
  return (
    <div className={`courses courses-${courses.length}`}>
      {courses.map((cert) => (
        <Link key={cert.slug} to={routes.certificationDetail(cert.slug)} className={`course course-${cert.slug}`}>
          <span className="course-top">
            <span>{cert.vendor}</span>
            <span>{cert.level}</span>
          </span>
          <span className="course-name">{cert.shortName}</span>
          <span className="course-line">{cert.tagline}</span>
          <span className="course-end">
            {cert.duration}
            <ArrowRight size={24} aria-hidden />
          </span>
        </Link>
      ))}
    </div>
  );
}
