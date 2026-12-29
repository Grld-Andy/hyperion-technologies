import { iconMap } from '../../constants/icons';
import type { Service } from '../../constants/services';

export function ServiceRows({ services, detailed = false }: { services: Service[]; detailed?: boolean }) {
  return (
    <ul className={detailed ? 'services services-full' : 'services'}>
      {services.map((service) => {
        const Icon = iconMap[service.icon];
        return (
          <li key={service.slug} id={service.slug}>
            <Icon size={28} strokeWidth={1.75} aria-hidden />
            <div>
              <h3 className="h4">{service.name}</h3>
              <p>{detailed ? service.description : service.summary}</p>
            </div>
            {detailed ? (
              <ul className="services-points">
                {service.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
