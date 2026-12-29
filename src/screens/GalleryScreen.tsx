import { useMemo, useState } from 'react';
import { PageBanner } from '../components/ui/PageBanner';
import { gallery, galleryCategoryImages, galleryFilters, type GalleryCategory } from '../constants/gallery';
import { withTransition } from '../hooks/withTransition';

type Filter = 'All' | GalleryCategory;

export function GalleryScreen() {
  const [filter, setFilter] = useState<Filter>('All');

  // One photo exists per category today, so each category is shown once instead of repeating it.
  const visible = useMemo(() => {
    const categories = [...new Set(gallery.map((g) => g.category))];
    return filter === 'All' ? categories : categories.filter((c) => c === filter);
  }, [filter]);

  return (
    <>
      <PageBanner
        title="Life at Hyperion"
        shapes={[
          ['quarter', 'blue'],
          ['half', 'gold'],
          ['trace', 'blue'],
          ['arch', 'pale'],
          ['hex', 'blue'],
          ['quarter', 'pale'],
        ]}
      />
      <section className="section">
        <div className="wrap">
          <div className="chips" role="group" aria-label="Filter photos">
            {galleryFilters.map((cat) => (
              <button key={cat} type="button" onClick={() => withTransition(() => setFilter(cat))} aria-pressed={filter === cat}>
                {cat}
              </button>
            ))}
          </div>
          <div className={`gallery ${visible.length === 1 ? 'gallery-one' : ''}`}>
            {visible.map((category) => (
              <figure key={category} style={{ viewTransitionName: `photo-${category.replace(/\s+/g, '-')}` }}>
                <img src={galleryCategoryImages[category]} alt="" loading="lazy" />
                <figcaption>{category}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
