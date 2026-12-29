import type { ReactNode } from 'react';
import { Shape, type ShapeKind, type ShapeTone } from '../brand/Shape';

export type BannerShapes = Array<[ShapeKind, ShapeTone]>;

interface PageBannerProps {
  title: string;
  description?: string;
  /** Six tiles, so each page gets its own arrangement of the same shapes. */
  shapes?: BannerShapes;
  children?: ReactNode;
}

const defaultShapes: BannerShapes = [
  ['quarter', 'gold'],
  ['trace', 'blue'],
  ['arch', 'pale'],
  ['hex', 'blue'],
  ['half', 'pale'],
  ['quarter', 'blue'],
];

export function PageBanner({ title, description, shapes = defaultShapes, children }: PageBannerProps) {
  return (
    <section className="banner">
      <div className="wrap banner-in">
        <div className="banner-copy">
          <h1 className="h1">{title}</h1>
          {description ? <p className="lead">{description}</p> : null}
          {children}
        </div>
        <div className="banner-tiles" aria-hidden>
          {shapes.map(([kind, tone], i) => (
            <Shape key={`${kind}-${i}`} kind={kind} tone={tone} />
          ))}
        </div>
      </div>
    </section>
  );
}
