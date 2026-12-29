import { useState } from 'react';

export type ShapeKind = 'arch' | 'quarter' | 'trace' | 'half' | 'hex';
export type ShapeTone = 'gold' | 'blue' | 'navy' | 'pale';

const drawings: Record<ShapeKind, React.ReactNode> = {
  // The gold arch in the lower half of the logo.
  arch: (
    <>
      <path className="s-a" d="M10 100V50a40 40 0 0 1 80 0v50z" />
      <path className="s-b" d="M32 100V54a18 18 0 0 1 36 0v46z" />
    </>
  ),
  quarter: (
    <>
      <path className="s-a" d="M0 0h100A100 100 0 0 1 0 100z" />
      <path className="s-b" d="M0 0h50A50 50 0 0 1 0 50z" />
    </>
  ),
  // The logo's circuit lines, which end in nodes.
  trace: (
    <g className="s-line">
      <path pathLength="1" d="M0 26h34l14 14h22" />
      <path pathLength="1" d="M0 50h22l20 20h38" />
      <path pathLength="1" d="M0 74h14l14 14h20" />
      <circle className="s-dot" cx="76" cy="40" r="7" />
      <circle className="s-dot" cx="86" cy="70" r="7" />
      <circle className="s-dot" cx="54" cy="88" r="7" />
    </g>
  ),
  half: (
    <>
      <path className="s-a" d="M0 0a50 50 0 0 0 100 0z" />
      <path className="s-b" d="M0 100a50 50 0 0 1 100 0z" />
    </>
  ),
  hex: (
    <>
      <path className="s-a" d="M28 12h44l22 38-22 38H28L6 50z" />
      <circle className="s-b" cx="50" cy="50" r="17" />
    </>
  ),
};

/** One decorative tile cut from the logo. Pointing at it turns it a quarter. */
export function Shape({ kind, tone, className = '' }: { kind: ShapeKind; tone: ShapeTone; className?: string }) {
  const [turns, setTurns] = useState(0);
  const turn = kind === 'trace' ? undefined : () => setTurns((n) => n + 1);

  return (
    <div className={`tile shape shape-${tone} shape-${kind} ${className}`} onPointerEnter={turn} aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio={kind === 'quarter' || kind === 'half' ? 'xMidYMid slice' : kind === 'trace' ? 'xMinYMid meet' : undefined}>
        <g className="turn" style={{ transform: `rotate(${turns * 90}deg)` }}>
          {drawings[kind]}
        </g>
      </svg>
    </div>
  );
}
