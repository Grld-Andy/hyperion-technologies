import { ClosingCta } from '../components/sections/ClosingCta';
import { FaqList } from '../components/ui/FaqList';
import { PageBanner } from '../components/ui/PageBanner';
import { groupedFaqs } from '../constants/faq';

export function FaqScreen() {
  return (
    <>
      <PageBanner
        title="Frequently asked questions"
        shapes={[
          ['arch', 'gold'],
          ['quarter', 'blue'],
          ['half', 'pale'],
          ['hex', 'pale'],
          ['trace', 'blue'],
          ['arch', 'blue'],
        ]}
      />
      <section className="section">
        <div className="wrap">
          {groupedFaqs.map((group, i) => (
            <div key={group.category} className="split faq-group">
              <h2 className="h2">{group.category}</h2>
              <FaqList items={group.items} openFirst={i === 0} />
            </div>
          ))}
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
