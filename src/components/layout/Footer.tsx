import { Link } from 'react-router-dom';
import logo from '../../assets/hyperion-logo.jpg';
import { certifications } from '../../constants/certifications';
import { footerCompanyLinks, navItems, routes } from '../../constants/navigation';
import { site } from '../../constants/site';

export function Footer() {
  const resources = navItems.find((item) => item.key === 'resources')?.children ?? [];

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={logo} alt={site.name} />
            <address>
              {site.contact.addressShort}
              <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </address>
          </div>
          <nav aria-label="Courses">
            <h2>Courses</h2>
            {certifications.map((cert) => (
              <Link key={cert.slug} to={routes.certificationDetail(cert.slug)}>
                {cert.shortName}
              </Link>
            ))}
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <Link to={routes.services}>Services</Link>
            {footerCompanyLinks
              .filter((link) => link.to !== routes.blog)
              .map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ))}
          </nav>
          <nav aria-label="Resources">
            <h2>Resources</h2>
            {resources.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-end">
          <p>{site.copyright}</p>
          <p>{site.trademarkNotice}</p>
        </div>
      </div>
    </footer>
  );
}
