import React, { useId, useInsertionEffect } from 'react';
import { DiagramKind } from '../../types/curriculum';

const FONT_LABEL = '"Nunito", system-ui, -apple-system, sans-serif';

const DIAGRAM_STYLE_ID = 'cognito-diagram-stage-styles';

const DIAGRAM_STAGE_CSS = `
.cognito-diagram-stage {
  width: 100%;
  max-width: 610px;
  margin: 6px auto;
  display: flex;
  justify-content: center;
  align-items: center;
  background: transparent;
  border-radius: 16px;
  transition: background-color 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}
.cognito-diagram-stage--compact {
  max-width: 520px;
}
.cognito-diagram-stage svg {
  width: 100%;
  height: auto;
  max-height: 272px;
  display: block;
  overflow: visible;
}
.cognito-diagram-stage--compact svg {
  max-height: 205px;
}
:root[data-theme="dark"] .cognito-diagram-stage,
:root:has(> head > meta[name="color-scheme"][content="dark"]) .cognito-diagram-stage {
  background: #1f2228;
  padding: 14px 16px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 3px 14px rgba(0, 0, 0, 0.28);
}
:root[data-theme="dark"] .cognito-diagram-stage svg,
:root:has(> head > meta[name="color-scheme"][content="dark"]) .cognito-diagram-stage svg {
  filter: invert(0.89) hue-rotate(180deg) saturate(1.18) contrast(1.04);
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]):not(:has(> head > meta[name="color-scheme"][content="light"])) .cognito-diagram-stage {
    background: #1f2228;
    padding: 14px 16px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 3px 14px rgba(0, 0, 0, 0.28);
  }
  :root:not([data-theme="light"]):not(:has(> head > meta[name="color-scheme"][content="light"])) .cognito-diagram-stage svg {
    filter: invert(0.89) hue-rotate(180deg) saturate(1.18) contrast(1.04);
  }
}
.sp-exam-diagram-frame .cognito-diagram-stage {
  background: transparent !important;
  border: 0 !important;
  padding: 0 !important;
  box-shadow: none !important;
  margin: 0 auto;
}
`;

function useDiagramStyles() {
  useInsertionEffect(() => {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById(DIAGRAM_STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = DIAGRAM_STYLE_ID;
    style.textContent = DIAGRAM_STAGE_CSS;
    document.head.appendChild(style);
  }, []);
}

interface LabelProps {
  x: number;
  y: number;
  children: React.ReactNode;
  fill?: string;
  size?: number;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  letterSpacing?: string;
}

const CLabel: React.FC<LabelProps> = ({
  x,
  y,
  children,
  fill = '#4f5b6b',
  size = 11.5,
  anchor = 'middle',
  weight = 800,
  letterSpacing = '0.04em',
}) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fontFamily={FONT_LABEL}
    fontSize={size}
    fontWeight={weight}
    letterSpacing={letterSpacing}
    fill={fill}
  >
    {children}
  </text>
);

const PillHeader: React.FC<{
  cx: number;
  cy: number;
  width: number;
  text: string;
  bg: string;
  stroke: string;
  color: string;
}> = ({ cx, cy, width, text, bg, stroke, color }) => (
  <g>
    <rect
      x={cx - width / 2}
      y={cy - 12}
      width={width}
      height={24}
      rx={12}
      fill={bg}
      stroke={stroke}
      strokeWidth={1.6}
    />
    <CLabel x={cx} y={cy + 4} fill={color} size={10.5}>
      {text}
    </CLabel>
  </g>
);

const ArrowMarkerDefs: React.FC<{ prefix: string; colors: Record<string, string> }> = ({
  prefix,
  colors,
}) => (
  <defs>
    {Object.entries(colors).map(([key, color]) => (
      <marker
        key={key}
        id={`${prefix}-${key}`}
        viewBox="0 0 10 10"
        refX="7.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path
          d="M 1.5 1.5 L 8.5 5 L 1.5 8.5 z"
          fill={color}
          stroke={color}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </marker>
    ))}
  </defs>
);

const SharedDefs: React.FC<{ uid: string }> = ({ uid }) => (
  <ArrowMarkerDefs
    prefix={uid}
    colors={{
      dark: '#475569',
      slate: '#64748b',
      blue: '#1d7ac7',
      coral: '#d95378',
      teal: '#229680',
      amber: '#d68816',
      purple: '#7d3ec4',
    }}
  />
);

const hexPoints = (cx: number, cy: number, r: number): string => {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
};

export const EducationalDiagram: React.FC<{ kind: DiagramKind; compact?: boolean }> = ({
  kind,
  compact = false,
}) => {
  useDiagramStyles();
  const rawId = useId();
  const uid = `cd${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;

  const renderSvg = (): React.ReactNode => {
    switch (kind) {
      /* =====================================================================
       * 1. BACTERIAL CELL (1:1 Cognito mint capsule + purple flagellum style)
       * ===================================================================*/
      case 'bacterial-cell':
        return (
          <svg
            viewBox="0 0 560 232"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Labelled bacterial cell diagram showing circular chromosome, cytoplasm, plasmids, cell wall, cell membrane, and flagellum"
          >
            {/* Wavy purple flagellum emerging from upper-right end */}
            <path
              d="M 380 104 C 404 99, 434 111, 444 96 C 454 80, 405 70, 414 55 C 422 42, 448 42, 466 50"
              fill="none"
              stroke="#c64dd6"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            <path
              d="M 380 104 C 404 99, 434 111, 444 96 C 454 80, 405 70, 414 55 C 422 42, 448 42, 466 50"
              fill="none"
              stroke="#f5cbfc"
              strokeWidth="3.4"
              strokeLinecap="round"
            />

            {/* Tilted mint-teal capsule cell */}
            <g transform="translate(288 122) rotate(-11)">
              {/* Outer Cell Wall */}
              <rect
                x="-96"
                y="-45"
                width="192"
                height="90"
                rx="45"
                fill="#bcf2e4"
                stroke="#2da892"
                strokeWidth="2.6"
              />
              {/* Inner Cell Membrane + Cytoplasm */}
              <rect
                x="-87"
                y="-36"
                width="174"
                height="72"
                rx="36"
                fill="#effcf8"
                stroke="#49c2ac"
                strokeWidth="2"
              />

              {/* Subtle cytoplasmic ribosome dots (soft lilac & mint) */}
              <circle cx="-64" cy="-14" r="2.6" fill="#9f6ee0" opacity="0.85" />
              <circle cx="-54" cy="-19" r="2.2" fill="#46bea8" opacity="0.8" />
              <circle cx="-36" cy="-18" r="2.4" fill="#9f6ee0" opacity="0.75" />
              <circle cx="-67" cy="2" r="2" fill="#46bea8" opacity="0.75" />
              <circle cx="32" cy="-21" r="2.6" fill="#9f6ee0" opacity="0.85" />
              <circle cx="44" cy="22" r="2.5" fill="#9f6ee0" opacity="0.8" />
              <circle cx="64" cy="-4" r="2.6" fill="#9f6ee0" opacity="0.85" />
              <circle cx="70" cy="7" r="2.1" fill="#46bea8" opacity="0.8" />
              <circle cx="38" cy="4" r="2.2" fill="#46bea8" opacity="0.75" />
              <circle cx="-28" cy="23" r="2.3" fill="#46bea8" opacity="0.8" />

              {/* Plasmids (small circular DNA rings) */}
              <circle cx="-56" cy="8" r="5.5" fill="#f1e7fd" stroke="#7d52c7" strokeWidth="1.7" />
              <circle cx="-41" cy="18" r="4.6" fill="#f1e7fd" stroke="#7d52c7" strokeWidth="1.6" />
              <circle cx="49" cy="-11" r="5.3" fill="#f1e7fd" stroke="#7d52c7" strokeWidth="1.7" />
              <circle cx="57" cy="12" r="4.8" fill="#f1e7fd" stroke="#7d52c7" strokeWidth="1.6" />

              {/* Tangled Circular Chromosome in center */}
              <g fill="none" stroke="#4f5b6b" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
                <path d="M -18 -4 C -24 -20, 4 -24, 12 -10 C 20 4, 0 22, -14 14 C -26 6, -14 -14, 4 -12" />
                <path d="M -6 -18 C 14 -20, 24 2, 10 14 C -4 24, -22 10, -12 -4 C -4 -14, 16 4, 2 16" />
                <path d="M -20 4 C -12 22, 18 18, 20 0 C 20 -12, 2 -16, -8 -6" />
              </g>
            </g>

            {/* Curved Leader Lines & Cognito Labels */}
            {/* CIRCULAR CHROMOSOME */}
            <path
              d="M 284 42 C 284 64, 272 74, 281 103"
              fill="none"
              stroke="#556274"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <CLabel x={284} y={32} fill="#525e70">
              CIRCULAR CHROMOSOME
            </CLabel>

            {/* CYTOPLASM */}
            <path
              d="M 164 68 C 186 68, 184 96, 214 108"
              fill="none"
              stroke="#249682"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <CLabel x={158} y={72} anchor="end" fill="#208e7a">
              CYTOPLASM
            </CLabel>

            {/* PLASMIDS (forked smooth leaders to two rings) */}
            <path
              d="M 134 179 C 168 180, 166 140, 228 140"
              fill="none"
              stroke="#556274"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <path
              d="M 164 166 C 184 164, 212 156, 245 149"
              fill="none"
              stroke="#556274"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <CLabel x={126} y={183} anchor="end" fill="#525e70">
              PLASMIDS
            </CLabel>

            {/* CELL WALL */}
            <path
              d="M 432 143 C 402 145, 398 122, 381 120"
              fill="none"
              stroke="#249682"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <CLabel x={439} y={147} anchor="start" fill="#208e7a">
              CELL WALL
            </CLabel>

            {/* CELL MEMBRANE */}
            <path
              d="M 384 185 C 384 164, 366 152, 344 146"
              fill="none"
              stroke="#249682"
              strokeWidth="1.65"
              strokeLinecap="round"
            />
            <CLabel x={392} y={202} anchor="middle" fill="#208e7a">
              CELL MEMBRANE
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 2. VIRUS PARTICLE (1:1 Cognito coral-pink spiked capsid style)
       * ===================================================================*/
      case 'virus-particle': {
        const spikeAngles = [18, 54, 90, 126, 162, 198, 234, 270, 306, 342];
        const capDots: { x: number; y: number }[] = [];
        const hexR = 37;
        for (let edge = 0; edge < 6; edge++) {
          const a1 = (Math.PI / 3) * edge;
          const a2 = (Math.PI / 3) * (edge + 1);
          const x1 = 280 + hexR * Math.cos(a1);
          const y1 = 118 + hexR * Math.sin(a1);
          const x2 = 280 + hexR * Math.cos(a2);
          const y2 = 118 + hexR * Math.sin(a2);
          for (let step = 0; step < 5; step++) {
            const t = step / 5;
            capDots.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t });
          }
        }
        return (
          <svg
            viewBox="0 0 560 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Labelled virus particle diagram showing protein coat and genetic material"
          >
            {/* Radial glycoprotein spikes */}
            <g transform="translate(280 118)">
              {spikeAngles.map((deg) => (
                <g key={deg} transform={`rotate(${deg})`}>
                  <rect
                    x="-4.2"
                    y="-82"
                    width="8.4"
                    height="24"
                    rx="4"
                    fill="#f8a9be"
                    stroke="#cf486d"
                    strokeWidth="2.1"
                  />
                  <circle
                    cx="0"
                    cy="-83"
                    r="7.4"
                    fill="#f8a9be"
                    stroke="#cf486d"
                    strokeWidth="2.1"
                  />
                </g>
              ))}
            </g>

            {/* Outer spherical coral-pink coat */}
            <circle cx="280" cy="118" r="63" fill="#fad2de" stroke="#cf486d" strokeWidth="2.8" />
            <circle cx="280" cy="118" r="54" fill="#f7bdd0" opacity="0.45" />

            {/* Inner hexagonal capsid (protein coat) */}
            <polygon
              points={hexPoints(280, 118, 43)}
              fill="#fdebf0"
              stroke="#c73f66"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* Dotted inner capsomere ring */}
            {capDots.map((pt, i) => (
              <circle key={i} cx={pt.x} cy={pt.y} r="2.2" fill="#d9577c" opacity="0.85" />
            ))}

            {/* Wavy Genetic Material (DNA/RNA strands) */}
            <g strokeLinecap="round" fill="none">
              <path
                d="M 270 95 C 259 103, 279 111, 269 119 C 259 127, 278 135, 270 142"
                stroke="#397e82"
                strokeWidth="4.6"
              />
              <path
                d="M 270 95 C 259 103, 279 111, 269 119 C 259 127, 278 135, 270 142"
                stroke="#85dbcd"
                strokeWidth="1.7"
              />
              <path
                d="M 291 96 C 302 104, 282 112, 292 120 C 302 128, 284 135, 291 142"
                stroke="#536b7a"
                strokeWidth="4.6"
              />
              <path
                d="M 291 96 C 302 104, 282 112, 292 120 C 302 128, 284 135, 291 142"
                stroke="#a7cadb"
                strokeWidth="1.7"
              />
              {/* Tiny base-pair beads */}
              <circle cx="278" cy="107" r="2.6" fill="#e89a42" />
              <circle cx="282" cy="122" r="2.6" fill="#e36d8d" />
              <circle cx="277" cy="133" r="2.4" fill="#e89a42" />
            </g>

            {/* GENETIC MATERIAL label & curved leader */}
            <path
              d="M 192 206 C 224 208, 228 152, 262 124"
              fill="none"
              stroke="#556274"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <CLabel x={154} y={204} fill="#525e70">
              GENETIC
            </CLabel>
            <CLabel x={154} y={220} fill="#525e70">
              MATERIAL
            </CLabel>

            {/* PROTEIN COAT label & curved leader */}
            <path
              d="M 368 206 C 336 208, 326 172, 304 152"
              fill="none"
              stroke="#bd3c62"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <CLabel x={404} y={204} fill="#b5375d">
              PROTEIN
            </CLabel>
            <CLabel x={404} y={220} fill="#b5375d">
              COAT
            </CLabel>
          </svg>
        );
      }

      /* =====================================================================
       * 3. EUKARYOTIC VS PROKARYOTIC CELLS (Upgraded Cognito pastel style)
       * ===================================================================*/
      case 'eukaryotic-vs-prokaryotic':
        return (
          <svg
            viewBox="0 0 640 250"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Animal, Plant, and Bacterial cells comparison diagram"
          >
            {/* Animal Cell */}
            <g transform="translate(106 122)">
              <path
                d="M -66 -12 C -70 -46, -30 -58, 8 -54 C 48 -50, 74 -28, 68 8 C 62 42, 30 56, -12 54 C -48 52, -64 24, -66 -12 Z"
                fill="#fdecf2"
                stroke="#d4557a"
                strokeWidth="2.5"
              />
              {/* Nucleus */}
              <circle cx="-16" cy="-8" r="19" fill="#dec8f8" stroke="#7d3ec4" strokeWidth="2.1" />
              <circle cx="-19" cy="-11" r="6" fill="#b788ea" opacity="0.65" />
              {/* Mitochondria */}
              <g transform="translate(26 -14) rotate(-20)">
                <ellipse cx="0" cy="0" rx="14" ry="7.5" fill="#ffe1a8" stroke="#d48415" strokeWidth="1.8" />
                <path d="M -8 0 Q -4 -4, 0 0 T 8 0" fill="none" stroke="#c97810" strokeWidth="1.4" strokeLinecap="round" />
              </g>
              <g transform="translate(18 24) rotate(14)">
                <ellipse cx="0" cy="0" rx="13" ry="7" fill="#ffe1a8" stroke="#d48415" strokeWidth="1.8" />
                <path d="M -7 0 Q -3 -4, 0 0 T 7 0" fill="none" stroke="#c97810" strokeWidth="1.4" strokeLinecap="round" />
              </g>
              {/* Ribosomes */}
              <circle cx="-38" cy="22" r="2.5" fill="#6b778a" />
              <circle cx="-46" cy="10" r="2.3" fill="#6b778a" />
              <circle cx="-4" cy="28" r="2.4" fill="#6b778a" />
              <circle cx="42" cy="8" r="2.4" fill="#6b778a" />
            </g>
            {/* Animal labels */}
            <path d="M 74 42 C 74 62, 82 78, 86 96" fill="none" stroke="#7d3ec4" strokeWidth="1.5" strokeLinecap="round" />
            <CLabel x={70} y={33} fill="#6a2eb0" size={10.5}>
              NUCLEUS
            </CLabel>
            <path d="M 164 46 C 154 66, 146 82, 136 99" fill="none" stroke="#c97a0e" strokeWidth="1.5" strokeLinecap="round" />
            <CLabel x={168} y={37} fill="#b56c08" size={10}>
              MITOCHONDRIA
            </CLabel>
            <CLabel x={106} y={210} fill="#344054" size={12}>
              ANIMAL CELL
            </CLabel>
            <CLabel x={106} y={227} fill="#768499" size={10} weight={700}>
              (EUKARYOTE)
            </CLabel>

            {/* Plant Cell */}
            <g transform="translate(322 122)">
              {/* Cellulose Cell Wall */}
              <rect
                x="-70"
                y="-54"
                width="140"
                height="108"
                rx="18"
                fill="#c3f0ce"
                stroke="#2b964c"
                strokeWidth="2.8"
              />
              {/* Cell Membrane */}
              <rect
                x="-61"
                y="-45"
                width="122"
                height="90"
                rx="12"
                fill="#f1fcf4"
                stroke="#4ebc6e"
                strokeWidth="1.8"
              />
              {/* Permanent Vacuole */}
              <ellipse cx="10" cy="4" rx="31" ry="23" fill="#cbe9fe" stroke="#2686d6" strokeWidth="2" />
              {/* Nucleus */}
              <circle cx="-38" cy="-14" r="14" fill="#dec8f8" stroke="#7d3ec4" strokeWidth="2" />
              {/* Chloroplasts */}
              <g transform="translate(-36 22) rotate(12)">
                <ellipse cx="0" cy="0" rx="12" ry="6.5" fill="#7ce096" stroke="#22823e" strokeWidth="1.7" />
                <line x1="-6" y1="0" x2="6" y2="0" stroke="#1c6e34" strokeWidth="1.3" />
              </g>
              <g transform="translate(36 -26) rotate(-14)">
                <ellipse cx="0" cy="0" rx="12" ry="6.5" fill="#7ce096" stroke="#22823e" strokeWidth="1.7" />
                <line x1="-6" y1="0" x2="6" y2="0" stroke="#1c6e34" strokeWidth="1.3" />
              </g>
              <g transform="translate(34 28) rotate(18)">
                <ellipse cx="0" cy="0" rx="11" ry="6" fill="#7ce096" stroke="#22823e" strokeWidth="1.7" />
              </g>
              {/* Tiny Mitochondrion */}
              <ellipse cx="-2" cy="-32" rx="9" ry="5" fill="#ffe1a8" stroke="#d48415" strokeWidth="1.5" />
            </g>
            {/* Plant labels */}
            <path d="M 274 42 C 274 54, 276 62, 276 69" fill="none" stroke="#238742" strokeWidth="1.5" strokeLinecap="round" />
            <CLabel x={268} y={33} fill="#1f7a3b" size={10.5}>
              CELL WALL
            </CLabel>
            <path d="M 358 42 C 354 68, 344 88, 338 106" fill="none" stroke="#207cc9" strokeWidth="1.5" strokeLinecap="round" />
            <CLabel x={364} y={33} fill="#1766ad" size={10.5}>
              VACUOLE
            </CLabel>
            <CLabel x={322} y={210} fill="#344054" size={12}>
              PLANT CELL
            </CLabel>
            <CLabel x={322} y={227} fill="#768499" size={10} weight={700}>
              (EUKARYOTE)
            </CLabel>

            {/* Bacterial Cell */}
            <g>
              {/* Flagellum */}
              <path
                d="M 588 109 C 603 104, 616 112, 622 101 C 628 90, 604 82, 612 72 C 618 64, 630 66, 634 71"
                fill="none"
                stroke="#c64dd6"
                strokeWidth="5.2"
                strokeLinecap="round"
              />
              <path
                d="M 588 109 C 603 104, 616 112, 622 101 C 628 90, 604 82, 612 72 C 618 64, 630 66, 634 71"
                fill="none"
                stroke="#f5cbfc"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <g transform="translate(526 122) rotate(-10)">
                <rect x="-64" y="-36" width="128" height="72" rx="36" fill="#bcf2e4" stroke="#2da892" strokeWidth="2.5" />
                <rect x="-56" y="-28" width="112" height="56" rx="28" fill="#effcf8" stroke="#49c2ac" strokeWidth="1.8" />
                {/* Circular DNA */}
                <path
                  d="M -18 -4 C -22 -18, 4 -18, 10 -6 C 16 6, -4 18, -14 10 C -22 2, -6 -14, 12 -4 C 20 2, 10 18, -6 14"
                  fill="none"
                  stroke="#4f5b6b"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                {/* Plasmids */}
                <circle cx="32" cy="10" r="5.5" fill="#f1e7fd" stroke="#7d52c7" strokeWidth="1.7" />
                <circle cx="-36" cy="10" r="4.6" fill="#f1e7fd" stroke="#7d52c7" strokeWidth="1.6" />
                <circle cx="28" cy="-12" r="2.3" fill="#9f6ee0" />
                <circle cx="-34" cy="-11" r="2.3" fill="#46bea8" />
              </g>
            </g>
            {/* Bacterial labels */}
            <path d="M 508 42 C 510 68, 514 86, 520 108" fill="none" stroke="#525e70" strokeWidth="1.5" strokeLinecap="round" />
            <CLabel x={508} y={33} fill="#525e70" size={10.5}>
              CIRCULAR DNA
            </CLabel>
            <path d="M 594 172 C 586 158, 574 146, 562 132" fill="none" stroke="#7d52c7" strokeWidth="1.5" strokeLinecap="round" />
            <CLabel x={596} y={185} fill="#6b3eb8" size={10}>
              PLASMIDS
            </CLabel>
            <CLabel x={526} y={212} fill="#344054" size={12}>
              BACTERIAL CELL
            </CLabel>
            <CLabel x={526} y={229} fill="#768499" size={10} weight={700}>
              (PROKARYOTE)
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 4. ROOT HAIR VS PALISADE CELL (Preserves X marker on Root hair nucleus!)
       * ===================================================================*/
      case 'root-hair-vs-palisade':
        return (
          <svg
            viewBox="0 0 600 238"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Root hair cell and leaf palisade cell diagram with structure labelled X"
          >
            {/* Root Hair Cell */}
            <g transform="translate(152 112)">
              {/* Outer Cell Wall */}
              <path
                d="M -98 -44 L 4 -44 C 15 -44, 24 -35, 24 -24 L 24 -12 L 92 -12 C 103 -12, 108 -5, 108 2 C 108 9, 103 16, 92 16 L 24 16 L 24 28 C 24 39, 15 48, 4 48 L -98 48 C -109 48, -118 39, -118 28 L -118 -24 C -118 -35, -109 -44, -98 -44 Z"
                fill="#c9f0d5"
                stroke="#329457"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              {/* Inner Cell Membrane */}
              <path
                d="M -92 -37 L -2 -37 C 8 -37, 16 -29, 16 -19 L 16 -5 L 91 -5 C 97 -5, 100 -2, 100 2 C 100 6, 97 9, 91 9 L 16 9 L 16 23 C 16 33, 8 41, -2 41 L -92 41 C -102 41, -110 33, -110 23 L -110 -19 C -110 -29, -102 -37, -92 -37 Z"
                fill="#f2fcf5"
                stroke="#53bd78"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Vacuole extending toward hair */}
              <path
                d="M -52 -16 C -34 -24, 2 -22, 12 -4 L 78 -2 C 84 -2, 84 6, 78 6 L 12 8 C 2 26, -34 28, -52 20 C -66 12, -66 -8, -52 -16 Z"
                fill="#cde9fe"
                stroke="#2b8ad9"
                strokeWidth="1.8"
              />
              {/* Structure X (Nucleus) */}
              <circle cx="-84" cy="-14" r="11" fill="#dbc4f7" stroke="#783fc2" strokeWidth="2.1" />
              <circle cx="-86" cy="-16" r="3.4" fill="#9f6ce0" opacity="0.6" />

              {/* Curved leader pointing to X */}
              <path
                d="M -92 -23 C -102 -42, -108 -56, -114 -68"
                fill="none"
                stroke="#184770"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="-118" cy="-80" r="14" fill="#e6f4fe" stroke="#184770" strokeWidth="2" />
              <CLabel x={-118} y={-75} fill="#0b3c61" size={14.5}>
                X
              </CLabel>

              <CLabel x={-8} y={88} fill="#344054" size={12.5}>
                ROOT HAIR CELL
              </CLabel>
            </g>

            {/* Leaf Palisade Cell */}
            <g transform="translate(446 112)">
              {/* Outer Cell Wall */}
              <rect
                x="-60"
                y="-64"
                width="120"
                height="128"
                rx="18"
                fill="#c9f0d5"
                stroke="#329457"
                strokeWidth="2.6"
              />
              {/* Inner Cell Membrane */}
              <rect
                x="-51"
                y="-55"
                width="102"
                height="110"
                rx="12"
                fill="#f2fcf5"
                stroke="#53bd78"
                strokeWidth="1.8"
              />
              {/* Permanent Vacuole */}
              <rect
                x="-26"
                y="-30"
                width="52"
                height="66"
                rx="16"
                fill="#cde9fe"
                stroke="#2b8ad9"
                strokeWidth="1.8"
              />
              {/* Nucleus near top */}
              <circle cx="0" cy="-42" r="8.5" fill="#dbc4f7" stroke="#783fc2" strokeWidth="1.8" />
              {/* Green oval Chloroplasts arranged around cytoplasm */}
              {[
                { cx: -38, cy: -34, rot: -15 },
                { cx: -39, cy: -6, rot: 8 },
                { cx: -38, cy: 22, rot: -10 },
                { cx: -28, cy: 44, rot: 22 },
                { cx: 38, cy: -32, rot: 14 },
                { cx: 39, cy: -4, rot: -8 },
                { cx: 38, cy: 24, rot: 12 },
                { cx: 26, cy: 44, rot: -20 },
              ].map((ch, idx) => (
                <g key={idx} transform={`translate(${ch.cx} ${ch.cy}) rotate(${ch.rot})`}>
                  <ellipse cx="0" cy="0" rx="8.5" ry="5.2" fill="#7be095" stroke="#22823e" strokeWidth="1.5" />
                  <line x1="-4.5" y1="0" x2="4.5" y2="0" stroke="#1d6e35" strokeWidth="1.1" />
                </g>
              ))}

              <CLabel x={0} y={88} fill="#344054" size={12.5}>
                LEAF PALISADE CELL
              </CLabel>
            </g>
          </svg>
        );

      /* =====================================================================
       * 5. MICROSCOPE & I = A x M TRIANGLE (Upgraded Cognito pastel style)
       * ===================================================================*/
      case 'microscope':
        return (
          <svg
            viewBox="0 0 600 245"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Light microscope parts and magnification formula triangle I equals A times M"
          >
            {/* Pastel Light Microscope */}
            <g transform="translate(108 18)">
              {/* Subtle upward light beam from mirror to slide */}
              <path d="M 65 162 L 56 124 L 74 124 Z" fill="#fff2b3" opacity="0.7" />
              {/* Base */}
              <rect x="20" y="176" width="128" height="16" rx="8" fill="#b7daf7" stroke="#256ea8" strokeWidth="2.3" />
              {/* Curved Arm */}
              <path
                d="M 118 176 L 118 76 C 118 52, 102 42, 82 42 L 72 42"
                fill="none"
                stroke="#256ea8"
                strokeWidth="15"
                strokeLinecap="round"
              />
              <path
                d="M 118 176 L 118 76 C 118 52, 102 42, 82 42 L 72 42"
                fill="none"
                stroke="#d6ecfd"
                strokeWidth="9.5"
                strokeLinecap="round"
              />
              {/* Body Tube */}
              <rect x="52" y="24" width="26" height="58" rx="6" fill="#d6ecfd" stroke="#256ea8" strokeWidth="2.2" />
              {/* Eyepiece */}
              <rect x="56" y="8" width="18" height="18" rx="4" fill="#8bc7f7" stroke="#1b5d94" strokeWidth="2.2" />
              {/* Objective Lens Turret */}
              <rect x="57" y="82" width="16" height="16" rx="3" fill="#dec8f8" stroke="#7d3ec4" strokeWidth="2" />
              {/* Stage & Slide */}
              <rect x="26" y="116" width="76" height="9" rx="4" fill="#52647a" stroke="#2c3a4d" strokeWidth="1.8" />
              <rect x="48" y="111" width="34" height="5" rx="2" fill="#9eead4" stroke="#238f7b" strokeWidth="1.3" />
              {/* Focus Knobs */}
              <circle cx="118" cy="112" r="11.5" fill="#ffe1a8" stroke="#cc7e12" strokeWidth="2.2" />
              <circle cx="118" cy="112" r="4.5" fill="#fff4d6" stroke="#cc7e12" strokeWidth="1.6" />
              {/* Light Source / Mirror */}
              <circle cx="65" cy="156" r="13" fill="#ffef9e" stroke="#cf8c12" strokeWidth="2.2" />
              <circle cx="65" cy="156" r="6" fill="#fff9d6" />

              {/* Curved leader labels */}
              <path d="M 12 18 C 30 18, 42 18, 52 18" fill="none" stroke="#1b5d94" strokeWidth="1.6" strokeLinecap="round" />
              <CLabel x={6} y={22} anchor="end" fill="#17598f" size={10.5}>
                EYEPIECE (×10)
              </CLabel>

              <path d="M 12 90 C 30 90, 44 90, 54 90" fill="none" stroke="#7d3ec4" strokeWidth="1.6" strokeLinecap="round" />
              <CLabel x={6} y={94} anchor="end" fill="#6a2eb0" size={10.5}>
                OBJECTIVE LENS
              </CLabel>

              <path d="M 4 122 C 12 122, 18 121, 24 121" fill="none" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" />
              <CLabel x={-2} y={125} anchor="end" fill="#3d4c5e" size={10.5}>
                STAGE
              </CLabel>

              <path d="M 12 162 C 28 162, 38 158, 49 157" fill="none" stroke="#c47e0e" strokeWidth="1.6" strokeLinecap="round" />
              <CLabel x={6} y={166} anchor="end" fill="#a86808" size={10.5}>
                LIGHT SOURCE
              </CLabel>

              <path d="M 156 112 C 146 112, 138 112, 132 112" fill="none" stroke="#c47e0e" strokeWidth="1.6" strokeLinecap="round" />
              <CLabel x={162} y={116} anchor="start" fill="#a86808" size={10.5}>
                FOCUS KNOBS
              </CLabel>
            </g>

            {/* Magnification Formula Triangle */}
            <g transform="translate(376 26)">
              <polygon
                points="98,12 178,146 18,146"
                fill="#dff1fe"
                stroke="#2484d6"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <line x1="57" y1="81" x2="139" y2="81" stroke="#2484d6" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="98" y1="81" x2="98" y2="146" stroke="#2484d6" strokeWidth="2.4" strokeLinecap="round" />
              <CLabel x={98} y={64} fill="#6a2eb0" size={26}>
                I
              </CLabel>
              <CLabel x={66} y={126} fill="#1766ad" size={24}>
                A
              </CLabel>
              <CLabel x={130} y={126} fill="#1f7f6b" size={24}>
                M
              </CLabel>
              {/* Subtle x operator circle */}
              <circle cx="98" cy="114" r="9.5" fill="#ffffff" stroke="#2484d6" strokeWidth="1.6" />
              <CLabel x={98} y={118} fill="#1766ad" size={12}>
                ×
              </CLabel>

              <CLabel x={98} y={176} fill="#1766ad" size={11.5}>
                IMAGE = ACTUAL × MAGNIFICATION
              </CLabel>
              <CLabel x={98} y={196} fill="#667385" size={10.5} weight={700}>
                1 mm = 1,000 µm
              </CLabel>
            </g>
          </svg>
        );

      /* =====================================================================
       * 6. ATOMIC STRUCTURE (Upgraded Cognito pastel Carbon-12 atom)
       * ===================================================================*/
      case 'atomic-structure':
        return (
          <svg
            viewBox="0 0 600 242"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Carbon-12 atomic structure diagram showing protons, neutrons, and electron shells"
          >
            {/* Carbon Atom */}
            <g transform="translate(184 120)">
              {/* Electron Shells */}
              <circle cx="0" cy="0" r="82" fill="none" stroke="#7c93ad" strokeWidth="2.1" strokeDasharray="6 4" />
              <circle cx="0" cy="0" r="46" fill="none" stroke="#5b7491" strokeWidth="2.1" />

              {/* Soft Nucleus Halo */}
              <circle cx="0" cy="0" r="24" fill="#fdeff4" opacity="0.85" />
              {/* Protons (pink +) & Neutrons (mint) clustered */}
              <circle cx="-9" cy="-8" r="6.5" fill="#f9afc3" stroke="#cc456b" strokeWidth="1.6" />
              <circle cx="7" cy="-9" r="6.5" fill="#a8ebd4" stroke="#289980" strokeWidth="1.6" />
              <circle cx="-11" cy="6" r="6.5" fill="#a8ebd4" stroke="#289980" strokeWidth="1.6" />
              <circle cx="10" cy="5" r="6.5" fill="#f9afc3" stroke="#cc456b" strokeWidth="1.6" />
              <circle cx="-1" cy="11" r="6.5" fill="#f9afc3" stroke="#cc456b" strokeWidth="1.6" />
              <circle cx="-1" cy="-2" r="6.8" fill="#a8ebd4" stroke="#289980" strokeWidth="1.6" />
              <circle cx="0" cy="-12" r="5.5" fill="#f9afc3" stroke="#cc456b" strokeWidth="1.5" />

              {/* Inner Shell Electrons (2) */}
              {[
                { x: 0, y: -46 },
                { x: 0, y: 46 },
              ].map((e, i) => (
                <g key={`in-${i}`} transform={`translate(${e.x} ${e.y})`}>
                  <circle cx="0" cy="0" r="7.5" fill="#70bffa" stroke="#186db5" strokeWidth="1.8" />
                  <line x1="-3.5" y1="0" x2="3.5" y2="0" stroke="#0c3c66" strokeWidth="1.8" strokeLinecap="round" />
                </g>
              ))}

              {/* Outer Shell Electrons (4) */}
              {[
                { x: 0, y: -82 },
                { x: 82, y: 0 },
                { x: 0, y: 82 },
                { x: -82, y: 0 },
              ].map((e, i) => (
                <g key={`out-${i}`} transform={`translate(${e.x} ${e.y})`}>
                  <circle cx="0" cy="0" r="7.5" fill="#70bffa" stroke="#186db5" strokeWidth="1.8" />
                  <line x1="-3.5" y1="0" x2="3.5" y2="0" stroke="#0c3c66" strokeWidth="1.8" strokeLinecap="round" />
                </g>
              ))}
            </g>

            {/* Curved Leader Callouts */}
            <path d="M 332 54 C 280 54, 240 82, 204 110" fill="none" stroke="#c43f66" strokeWidth="1.65" strokeLinecap="round" />
            <CLabel x={340} y={52} anchor="start" fill="#b5375d" size={12}>
              NUCLEUS
            </CLabel>
            <CLabel x={340} y={68} anchor="start" fill="#5e6b7d" size={10.5} weight={700}>
              6 PROTONS (+) &amp; 6 NEUTRONS (0)
            </CLabel>

            <path d="M 332 118 C 306 118, 290 120, 276 120" fill="none" stroke="#1d74bf" strokeWidth="1.65" strokeLinecap="round" />
            <CLabel x={340} y={116} anchor="start" fill="#1766ad" size={12}>
              ELECTRON (−)
            </CLabel>
            <CLabel x={340} y={132} anchor="start" fill="#5e6b7d" size={10.5} weight={700}>
              ORBITING IN SHELLS (CARBON: 2, 4)
            </CLabel>

            {/* Pastel Subatomic Particle Key */}
            <g transform="translate(328 166)">
              <rect x="0" y="0" width="256" height="56" rx="12" fill="#f5f8fc" stroke="#d9e3ef" strokeWidth="1.5" />
              <circle cx="20" cy="19" r="6" fill="#f9afc3" stroke="#cc456b" strokeWidth="1.6" />
              <CLabel x={32} y={23} anchor="start" fill="#b5375d" size={10}>
                PROTON (+1, MASS 1)
              </CLabel>
              <circle cx="20" cy="40" r="6" fill="#a8ebd4" stroke="#289980" strokeWidth="1.6" />
              <CLabel x={32} y={44} anchor="start" fill="#1f7f6b" size={10}>
                NEUTRON (0, MASS 1)
              </CLabel>
              <circle cx="178" cy="29" r="6" fill="#70bffa" stroke="#186db5" strokeWidth="1.6" />
              <CLabel x={190} y={33} anchor="start" fill="#1766ad" size={10}>
                e⁻ (−1)
              </CLabel>
            </g>
          </svg>
        );

      /* =====================================================================
       * 7. CIRCUIT SERIES VS PARALLEL (Upgraded Cognito pastel style)
       * ===================================================================*/
      case 'circuit-series-parallel':
        return (
          <svg
            viewBox="0 0 620 240"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Series and parallel electrical circuits comparison"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ blue: '#1f7ec9', purple: '#7d3ec4' }} />

            {/* Subtle vertical center divider */}
            <line x1="310" y1="18" x2="310" y2="224" stroke="#d5dde8" strokeWidth="1.6" strokeDasharray="5 5" />

            {/* SERIES CIRCUIT */}
            <PillHeader cx={155} cy={22} width={132} text="SERIES CIRCUIT" bg="#e4f3ff" stroke="#7bc0f7" color="#1766ad" />

            <g transform="translate(55 46)">
              {/* Clean split wires stopping at battery plates (no background mask!) */}
              <path
                d="M 90 14 L 18 14 C 10 14, 6 18, 6 26 L 6 106 C 6 114, 10 118, 18 118 L 182 118 C 190 118, 194 114, 194 106 L 194 26 C 194 18, 190 14, 182 14 L 108 14"
                fill="none"
                stroke="#4a5b70"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Battery Cell */}
              <line x1="92" y1="0" x2="92" y2="28" stroke="#1766ad" strokeWidth="3" strokeLinecap="round" />
              <line x1="106" y1="6" x2="106" y2="22" stroke="#1766ad" strokeWidth="4.6" strokeLinecap="round" />
              <CLabel x={82} y={4} fill="#1766ad" size={11}>
                +
              </CLabel>
              <CLabel x={116} y={4} fill="#525e70" size={11}>
                −
              </CLabel>

              {/* Current direction arrows */}
              <path d="M 30 14 L 58 14" stroke="#1f7ec9" strokeWidth="2.2" markerEnd={`url(#${uid}-blue)`} />
              <path d="M 194 56 L 194 82" stroke="#1f7ec9" strokeWidth="2.2" markerEnd={`url(#${uid}-blue)`} />

              {/* Two Glowing Pastel Lamps */}
              {[62, 138].map((cx) => (
                <g key={cx} transform={`translate(${cx} 118)`}>
                  <circle cx="0" cy="0" r="15" fill="#fff0a6" stroke="#d48c14" strokeWidth="2.4" />
                  <line x1="-8" y1="-8" x2="8" y2="8" stroke="#b8730a" strokeWidth="2" strokeLinecap="round" />
                  <line x1="8" y1="-8" x2="-8" y2="8" stroke="#b8730a" strokeWidth="2" strokeLinecap="round" />
                </g>
              ))}
            </g>

            <CLabel x={155} y={204} fill="#1766ad" size={11.5}>
              SAME CURRENT (I₁ = I₂)
            </CLabel>
            <CLabel x={155} y={222} fill="#5c697a" size={10.5} weight={700}>
              VOLTAGE SHARED: Vₜ = V₁ + V₂
            </CLabel>

            {/* PARALLEL CIRCUIT */}
            <PillHeader cx={465} cy={22} width={146} text="PARALLEL CIRCUIT" bg="#f2e8fd" stroke="#c398f0" color="#682eb0" />

            <g transform="translate(365 46)">
              {/* Outer split loop */}
              <path
                d="M 90 14 L 18 14 C 10 14, 6 18, 6 26 L 6 112 C 6 120, 10 124, 18 124 L 182 124 C 190 124, 194 120, 194 112 L 194 26 C 194 18, 190 14, 182 14 L 108 14"
                fill="none"
                stroke="#4a5b70"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Middle parallel branch */}
              <line x1="6" y1="72" x2="194" y2="72" stroke="#4a5b70" strokeWidth="2.6" />
              <circle cx="6" cy="72" r="4" fill="#682eb0" />
              <circle cx="194" cy="72" r="4" fill="#682eb0" />

              {/* Battery Cell */}
              <line x1="92" y1="0" x2="92" y2="28" stroke="#682eb0" strokeWidth="3" strokeLinecap="round" />
              <line x1="106" y1="6" x2="106" y2="22" stroke="#682eb0" strokeWidth="4.6" strokeLinecap="round" />
              <CLabel x={82} y={4} fill="#682eb0" size={11}>
                +
              </CLabel>
              <CLabel x={116} y={4} fill="#525e70" size={11}>
                −
              </CLabel>

              {/* Branching Current Arrows */}
              <path d="M 30 72 L 58 72" stroke="#7d3ec4" strokeWidth="2.1" markerEnd={`url(#${uid}-purple)`} />
              <path d="M 30 124 L 58 124" stroke="#7d3ec4" strokeWidth="2.1" markerEnd={`url(#${uid}-purple)`} />

              {/* Two Lamps on Separate Branches */}
              {[72, 124].map((cy) => (
                <g key={cy} transform={`translate(100 ${cy})`}>
                  <circle cx="0" cy="0" r="14.5" fill="#fff0a6" stroke="#d48c14" strokeWidth="2.4" />
                  <line x1="-7.5" y1="-7.5" x2="7.5" y2="7.5" stroke="#b8730a" strokeWidth="2" strokeLinecap="round" />
                  <line x1="7.5" y1="-7.5" x2="-7.5" y2="7.5" stroke="#b8730a" strokeWidth="2" strokeLinecap="round" />
                </g>
              ))}
            </g>

            <CLabel x={465} y={204} fill="#682eb0" size={11.5}>
              SAME VOLTAGE (V₁ = V₂)
            </CLabel>
            <CLabel x={465} y={222} fill="#5c697a" size={10.5} weight={700}>
              CURRENT SPLITS: Iₜ = I₁ + I₂
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 8. TRANSVERSE WAVE (Upgraded Cognito pastel style)
       * ===================================================================*/
      case 'transverse-wave':
        return (
          <svg
            viewBox="0 0 620 238"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Transverse wave diagram showing wavelength, amplitude, peak, trough, and oscillation direction"
          >
            <ArrowMarkerDefs
              prefix={uid}
              colors={{ teal: '#229680', blue: '#1d7ac7', coral: '#d14a70', slate: '#5b687a' }}
            />

            {/* Oscillation perpendicular indicator on left */}
            <line
              x1="38"
              y1="96"
              x2="38"
              y2="156"
              stroke="#d14a70"
              strokeWidth="2.2"
              markerStart={`url(#${uid}-coral)`}
              markerEnd={`url(#${uid}-coral)`}
            />
            <CLabel x={38} y={84} fill="#b8375d" size={9.5}>
              VIBRATION
            </CLabel>
            <CLabel x={38} y={172} fill="#b8375d" size={9.5}>
              (90° TO WAVE)
            </CLabel>

            {/* Rest / Equilibrium Line */}
            <line x1="76" y1="126" x2="554" y2="126" stroke="#9aa8ba" strokeWidth="2" strokeDasharray="6 5" />
            <CLabel x={552} y={144} anchor="end" fill="#6d7b8f" size={9.5}>
              REST POSITION
            </CLabel>

            {/* Smooth Pastel Purple Transverse Wave (2 full wavelengths: 82..502, λ=210) */}
            <path
              d="M 82 126 C 101 90, 115 64, 134.5 64 C 154 64, 168 90, 187 126 C 206 162, 220 188, 239.5 188 C 259 188, 273 162, 292 126 C 311 90, 325 64, 344.5 64 C 364 64, 378 90, 397 126 C 416 162, 430 188, 449.5 188 C 469 188, 483 162, 502 126"
              fill="none"
              stroke="#e4cffb"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M 82 126 C 101 90, 115 64, 134.5 64 C 154 64, 168 90, 187 126 C 206 162, 220 188, 239.5 188 C 259 188, 273 162, 292 126 C 311 90, 325 64, 344.5 64 C 364 64, 378 90, 397 126 C 416 162, 430 188, 449.5 188 C 469 188, 483 162, 502 126"
              fill="none"
              stroke="#8438cc"
              strokeWidth="3.4"
              strokeLinecap="round"
            />

            {/* Wavelength Bracket (Peak 1 to Peak 2) */}
            <line x1="134.5" y1="34" x2="134.5" y2="62" stroke="#229680" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="344.5" y1="34" x2="344.5" y2="62" stroke="#229680" strokeWidth="1.5" strokeDasharray="3 3" />
            <line
              x1="140.5"
              y1="38"
              x2="338.5"
              y2="38"
              stroke="#229680"
              strokeWidth="2.3"
              markerStart={`url(#${uid}-teal)`}
              markerEnd={`url(#${uid}-teal)`}
            />
            <CLabel x={239.5} y={24} fill="#1b7f6c" size={11.5}>
              WAVELENGTH (λ)
            </CLabel>

            {/* Amplitude Vertical Bracket in clean open space on right */}
            <line x1="348" y1="64" x2="532" y2="64" stroke="#68b5f5" strokeWidth="1.5" strokeDasharray="4 4" />
            <line
              x1="522"
              y1="70"
              x2="522"
              y2="120"
              stroke="#1d7ac7"
              strokeWidth="2.4"
              markerStart={`url(#${uid}-blue)`}
              markerEnd={`url(#${uid}-blue)`}
            />
            <CLabel x={534} y={99} anchor="start" fill="#1766ad" size={11}>
              AMPLITUDE
            </CLabel>

            {/* Peak & Trough Markers */}
            <circle cx="134.5" cy="64" r="5" fill="#f9afc3" stroke="#cc456b" strokeWidth="2" />
            <path d="M 96 44 C 110 44, 122 50, 130 60" fill="none" stroke="#cc456b" strokeWidth="1.5" strokeLinecap="round" />
            <CLabel x={91} y={48} anchor="end" fill="#b5375d" size={10}>
              PEAK (CREST)
            </CLabel>

            <circle cx="239.5" cy="188" r="5" fill="#f9afc3" stroke="#cc456b" strokeWidth="2" />
            <path d="M 239.5 206 L 239.5 194" fill="none" stroke="#cc456b" strokeWidth="1.5" strokeLinecap="round" />
            <CLabel x={239.5} y={221} fill="#b5375d" size={10.5}>
              TROUGH
            </CLabel>

            {/* Energy / Wave Direction Arrow */}
            <line
              x1="406"
              y1="216"
              x2="536"
              y2="216"
              stroke="#5b687a"
              strokeWidth="2.2"
              markerEnd={`url(#${uid}-slate)`}
            />
            <CLabel x={468} y={207} fill="#4b5769" size={9.5}>
              WAVE DIRECTION
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 9. ENZYME LOCK-AND-KEY MODEL (NEW — Cognito pastel 3-step mechanism)
       * ===================================================================*/
      case 'enzyme-lock-key':
        return (
          <svg
            viewBox="0 0 640 236"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Enzyme lock and key model showing enzyme, active site, substrate, enzyme-substrate complex, and products"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ slate: '#6b7a8f' }} />

            {/* STAGE 1: Enzyme + Substrate */}
            <g transform="translate(98 118)">
              {/* Notched Mint Enzyme */}
              <path
                d="M -46 -36 C -26 -54, 18 -54, 34 -34 L 34 -18 L 6 -2 L 34 14 L 34 34 C 18 54, -26 54, -46 36 C -64 18, -64 -18, -46 -36 Z"
                fill="#bcf2e4"
                stroke="#289c84"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              {/* Complementary Coral-Pink Substrate approaching */}
              <path
                d="M 46 -2 L 70 -16 C 82 -18, 92 -8, 92 0 C 92 8, 82 18, 70 16 Z"
                fill="#fab8cb"
                stroke="#d44d72"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </g>
            {/* Stage 1 Labels */}
            <path d="M 68 44 C 68 56, 74 64, 80 72" fill="none" stroke="#228e79" strokeWidth="1.6" strokeLinecap="round" />
            <CLabel x={66} y={35} fill="#1f7f6b" size={11}>
              ENZYME
            </CLabel>

            <path d="M 184 52 C 180 70, 178 84, 174 98" fill="none" stroke="#c94369" strokeWidth="1.6" strokeLinecap="round" />
            <CLabel x={188} y={42} fill="#b5375d" size={11}>
              SUBSTRATE
            </CLabel>

            <path d="M 128 184 C 124 162, 120 144, 116 128" fill="none" stroke="#228e79" strokeWidth="1.6" strokeLinecap="round" />
            <CLabel x={128} y={200} fill="#1f7f6b" size={10.5}>
              ACTIVE SITE
            </CLabel>

            {/* Arrow 1 -> 2 */}
            <path
              d="M 206 118 Q 222 110, 238 118"
              fill="none"
              stroke="#6b7a8f"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-slate)`}
            />

            {/* STAGE 2: Enzyme-Substrate Complex */}
            <g transform="translate(314 118)">
              <path
                d="M -46 -36 C -26 -54, 18 -54, 34 -34 L 34 -18 L 6 -2 L 34 14 L 34 34 C 18 54, -26 54, -46 36 C -64 18, -64 -18, -46 -36 Z"
                fill="#bcf2e4"
                stroke="#289c84"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              {/* Docked Substrate */}
              <path
                d="M 9 -2 L 35 -16 C 47 -18, 57 -8, 57 0 C 57 8, 47 18, 35 16 Z"
                fill="#fab8cb"
                stroke="#d44d72"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Subtle reaction sparkle */}
              <circle cx="32" cy="-2" r="2.2" fill="#ffffff" />
            </g>
            <CLabel x={316} y={196} fill="#525e70" size={10.5}>
              ENZYME–SUBSTRATE
            </CLabel>
            <CLabel x={316} y={211} fill="#525e70" size={10.5}>
              COMPLEX
            </CLabel>

            {/* Arrow 2 -> 3 */}
            <path
              d="M 392 118 Q 408 110, 424 118"
              fill="none"
              stroke="#6b7a8f"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-slate)`}
            />

            {/* STAGE 3: Enzyme Unchanged + Products */}
            <g transform="translate(500 118)">
              <path
                d="M -46 -36 C -26 -54, 18 -54, 34 -34 L 34 -18 L 6 -2 L 34 14 L 34 34 C 18 54, -26 54, -46 36 C -64 18, -64 -18, -46 -36 Z"
                fill="#bcf2e4"
                stroke="#289c84"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              {/* Two separated pastel products drifting out */}
              <path
                d="M 46 -12 L 70 -26 C 82 -26, 90 -18, 90 -10 L 62 -10 Z"
                fill="#ffcfba"
                stroke="#d66547"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M 48 12 L 64 10 L 92 10 C 92 18, 84 26, 72 26 Z"
                fill="#e2c9fa"
                stroke="#8142c7"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </g>

            {/* Stage 3 Labels */}
            <path d="M 576 54 C 574 68, 572 78, 570 86" fill="none" stroke="#8142c7" strokeWidth="1.6" strokeLinecap="round" />
            <CLabel x={576} y={44} fill="#6c31b0" size={11}>
              PRODUCTS
            </CLabel>
            <CLabel x={500} y={196} fill="#1f7f6b" size={10.5}>
              ENZYME UNCHANGED
            </CLabel>
            <CLabel x={500} y={211} fill="#6b778a" size={9.5} weight={700}>
              (REUSABLE CATALYST)
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 10. OSMOSIS ACROSS PARTIALLY PERMEABLE MEMBRANE (NEW)
       * ===================================================================*/
      case 'osmosis-membrane':
        return (
          <svg
            viewBox="0 0 620 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Osmosis across a partially permeable membrane from dilute to concentrated sugar solution"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ blue: '#1d7ac7' }} />

            {/* Column Headers */}
            <CLabel x={182} y={24} fill="#1766ad" size={11.5}>
              DILUTE SOLUTION
            </CLabel>
            <CLabel x={182} y={39} fill="#62758a" size={9.5} weight={700}>
              HIGH WATER POTENTIAL
            </CLabel>

            <CLabel x={438} y={24} fill="#b5375d" size={11.5}>
              CONCENTRATED SOLUTION
            </CLabel>
            <CLabel x={438} y={39} fill="#62758a" size={9.5} weight={700}>
              LOW WATER POTENTIAL
            </CLabel>

            {/* Split Solution Tank */}
            <g>
              <path
                d="M 74 52 L 310 52 L 310 194 L 74 194 C 64 194, 56 186, 56 176 L 56 70 C 56 60, 64 52, 74 52 Z"
                fill="#eef7ff"
              />
              <path
                d="M 310 52 L 546 52 C 556 52, 564 60, 564 70 L 564 176 C 564 186, 556 194, 546 194 L 310 194 Z"
                fill="#fef1f5"
              />
              <rect
                x="56"
                y="52"
                width="508"
                height="142"
                rx="18"
                fill="none"
                stroke="#6e8299"
                strokeWidth="2.4"
              />
            </g>

            {/* Partially Permeable Membrane (vertical segments with small pores) */}
            {[56, 86, 116, 146, 174].map((y, idx) => (
              <rect
                key={idx}
                x="305"
                y={y}
                width="10"
                height={idx === 4 ? 16 : 18}
                rx="5"
                fill="#8ae3cc"
                stroke="#23947e"
                strokeWidth="1.8"
              />
            ))}

            {/* Left Chamber: Many small water circles + 2 large sugar hexagons */}
            {[
              [84, 78], [116, 70], [154, 82], [198, 72], [240, 84], [276, 74],
              [94, 122], [134, 114], [184, 128], [228, 118], [268, 126],
              [88, 166], [142, 162], [202, 168], [254, 160],
            ].map(([cx, cy], i) => (
              <circle key={`wl-${i}`} cx={cx} cy={cy} r="6.2" fill="#7ac5fc" stroke="#1e7ac7" strokeWidth="1.6" />
            ))}
            {[
              [122, 142],
              [224, 142],
            ].map(([cx, cy], i) => (
              <polygon
                key={`sl-${i}`}
                points={hexPoints(cx, cy, 12.5)}
                fill="#fab8cb"
                stroke="#cc456b"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
            ))}

            {/* Right Chamber: Many large sugar hexagons + few water circles */}
            {[
              [376, 76], [428, 80], [486, 74], [534, 86],
              [386, 124], [452, 128], [516, 122],
              [388, 168], [446, 168], [508, 166],
            ].map(([cx, cy], i) => (
              <polygon
                key={`sr-${i}`}
                points={hexPoints(cx, cy, 12.5)}
                fill="#fab8cb"
                stroke="#cc456b"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
            ))}
            {[
              [352, 102], [420, 108], [484, 146], [538, 152],
            ].map(([cx, cy], i) => (
              <circle key={`wr-${i}`} cx={cx} cy={cy} r="6.2" fill="#7ac5fc" stroke="#1e7ac7" strokeWidth="1.6" />
            ))}

            {/* Net Water Osmosis Arrows Passing Through Membrane Pores */}
            <path
              d="M 272 108 C 292 108, 316 108, 344 108"
              fill="none"
              stroke="#1d7ac7"
              strokeWidth="3.2"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-blue)`}
            />
            <path
              d="M 272 140 C 292 140, 316 140, 344 140"
              fill="none"
              stroke="#1d7ac7"
              strokeWidth="3.2"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-blue)`}
            />

            {/* Net Movement Badge */}
            <PillHeader
              cx={310}
              cy={216}
              width={254}
              text="NET WATER MOVEMENT (OSMOSIS) →"
              bg="#e3f3ff"
              stroke="#6cb8f5"
              color="#145d9e"
            />

            {/* Bottom-Left & Bottom-Right Key */}
            <g transform="translate(56 216)">
              <circle cx="8" cy="0" r="6" fill="#7ac5fc" stroke="#1e7ac7" strokeWidth="1.6" />
              <CLabel x={20} y={4} anchor="start" fill="#1766ad" size={9.5}>
                WATER
              </CLabel>
            </g>
            <g transform="translate(474 216)">
              <polygon points={hexPoints(10, 0, 8.5)} fill="#fab8cb" stroke="#cc456b" strokeWidth="1.6" />
              <CLabel x={24} y={4} anchor="start" fill="#b5375d" size={9.5}>
                SUGAR
              </CLabel>
            </g>
            <CLabel x={310} y={240} fill="#1f7f6b" size={9.5}>
              PARTIALLY PERMEABLE MEMBRANE
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 11. MITOSIS CELL DIVISION CYCLE (NEW — 4-step pastel stages)
       * ===================================================================*/
      case 'mitosis-cycle':
        return (
          <svg
            viewBox="0 0 660 238"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Four-stage mitosis diagram: DNA replication, alignment at equator, chromatid separation, and two identical daughter cells"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ purple: '#7d3ec4' }} />

            {/* STEP 1: DNA Replicates */}
            <g transform="translate(82 108)">
              <circle cx="0" cy="0" r="46" fill="#f5ecfd" stroke="#8949cf" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="29" fill="#fdfaff" stroke="#b98ee8" strokeWidth="1.6" strokeDasharray="4 3" />
              {/* X-shaped duplicated chromosomes */}
              <g stroke="#269980" strokeWidth="3.2" strokeLinecap="round">
                <line x1="-14" y1="-15" x2="-2" y2="1" />
                <line x1="-2" y1="-15" x2="-14" y2="1" />
              </g>
              <g stroke="#d44d72" strokeWidth="3.2" strokeLinecap="round">
                <line x1="4" y1="-4" x2="16" y2="14" />
                <line x1="16" y1="-4" x2="4" y2="14" />
              </g>
              {/* Step badge */}
              <circle cx="-36" cy="-38" r="11" fill="#8949cf" />
              <CLabel x={-36} y={-34} fill="#ffffff" size={11}>
                1
              </CLabel>
            </g>
            <CLabel x={82} y={182} fill="#5c2b99" size={10.5}>
              DNA REPLICATES
            </CLabel>
            <CLabel x={82} y={197} fill="#6b778a" size={9.5} weight={700}>
              (X-CHROMOSOMES)
            </CLabel>

            {/* Arrow 1 -> 2 */}
            <path d="M 138 108 L 176 108" stroke="#7d3ec4" strokeWidth="2.2" markerEnd={`url(#${uid}-purple)`} />

            {/* STEP 2: Line Up at Equator */}
            <g transform="translate(240 108)">
              <circle cx="0" cy="0" r="46" fill="#f5ecfd" stroke="#8949cf" strokeWidth="2.5" />
              {/* Spindle poles & fibres */}
              <g stroke="#d69c38" strokeWidth="1.2" strokeDasharray="3 2.5" opacity="0.9">
                <line x1="-35" y1="0" x2="0" y2="-16" />
                <line x1="-35" y1="0" x2="0" y2="16" />
                <line x1="35" y1="0" x2="0" y2="-16" />
                <line x1="35" y1="0" x2="0" y2="16" />
              </g>
              <circle cx="-36" cy="0" r="4.5" fill="#ffd98a" stroke="#c97d10" strokeWidth="1.5" />
              <circle cx="36" cy="0" r="4.5" fill="#ffd98a" stroke="#c97d10" strokeWidth="1.5" />
              {/* Aligned chromosomes along center */}
              <g stroke="#269980" strokeWidth="3.2" strokeLinecap="round">
                <line x1="-6" y1="-24" x2="6" y2="-8" />
                <line x1="6" y1="-24" x2="-6" y2="-8" />
              </g>
              <g stroke="#d44d72" strokeWidth="3.2" strokeLinecap="round">
                <line x1="-6" y1="8" x2="6" y2="24" />
                <line x1="6" y1="8" x2="-6" y2="24" />
              </g>
              <circle cx="-36" cy="-38" r="11" fill="#8949cf" />
              <CLabel x={-36} y={-34} fill="#ffffff" size={11}>
                2
              </CLabel>
            </g>
            <CLabel x={240} y={182} fill="#5c2b99" size={10.5}>
              ALIGN AT EQUATOR
            </CLabel>
            <CLabel x={240} y={197} fill="#6b778a" size={9.5} weight={700}>
              (SPINDLE FIBRES)
            </CLabel>

            {/* Arrow 2 -> 3 */}
            <path d="M 296 108 L 332 108" stroke="#7d3ec4" strokeWidth="2.2" markerEnd={`url(#${uid}-purple)`} />

            {/* STEP 3: Chromatids Pulled Apart */}
            <g transform="translate(402 108)">
              <ellipse cx="0" cy="0" rx="54" ry="42" fill="#f5ecfd" stroke="#8949cf" strokeWidth="2.5" />
              {/* Spindle fibres */}
              <g stroke="#d69c38" strokeWidth="1.2" strokeDasharray="3 2.5" opacity="0.9">
                <line x1="-43" y1="0" x2="-18" y2="-13" />
                <line x1="-43" y1="0" x2="-18" y2="13" />
                <line x1="43" y1="0" x2="18" y2="-13" />
                <line x1="43" y1="0" x2="18" y2="13" />
              </g>
              <circle cx="-44" cy="0" r="4.5" fill="#ffd98a" stroke="#c97d10" strokeWidth="1.5" />
              <circle cx="44" cy="0" r="4.5" fill="#ffd98a" stroke="#c97d10" strokeWidth="1.5" />
              {/* Separating V-chromatids */}
              <path d="M -12 -20 L -20 -13 L -12 -6" fill="none" stroke="#269980" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 12 -20 L 20 -13 L 12 -6" fill="none" stroke="#269980" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M -12 6 L -20 13 L -12 20" fill="none" stroke="#d44d72" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 12 6 L 20 13 L 12 20" fill="none" stroke="#d44d72" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="-44" cy="-36" r="11" fill="#8949cf" />
              <CLabel x={-44} y={-32} fill="#ffffff" size={11}>
                3
              </CLabel>
            </g>
            <CLabel x={402} y={182} fill="#5c2b99" size={10.5}>
              PULLED APART
            </CLabel>
            <CLabel x={402} y={197} fill="#6b778a" size={9.5} weight={700}>
              (OPPOSITE POLES)
            </CLabel>

            {/* Arrow 3 -> 4 */}
            <path d="M 466 108 L 502 108" stroke="#7d3ec4" strokeWidth="2.2" markerEnd={`url(#${uid}-purple)`} />

            {/* STEP 4: 2 Identical Daughter Cells */}
            <g transform="translate(578 108)">
              {[
                { x: -32, y: 0 },
                { x: 34, y: 0 },
              ].map((cell, i) => (
                <g key={i} transform={`translate(${cell.x} ${cell.y})`}>
                  <circle cx="0" cy="0" r="29" fill="#e6faf3" stroke="#289c84" strokeWidth="2.4" />
                  <circle cx="0" cy="0" r="17" fill="#ffffff" stroke="#7edcc6" strokeWidth="1.5" />
                  <line x1="-6" y1="-8" x2="-6" y2="6" stroke="#269980" strokeWidth="3" strokeLinecap="round" />
                  <line x1="6" y1="-6" x2="6" y2="8" stroke="#d44d72" strokeWidth="3" strokeLinecap="round" />
                </g>
              ))}
              <circle cx="-54" cy="-36" r="11" fill="#289c84" />
              <CLabel x={-54} y={-32} fill="#ffffff" size={11}>
                4
              </CLabel>
            </g>
            <CLabel x={578} y={182} fill="#1f7f6b" size={10.5}>
              2 IDENTICAL CELLS
            </CLabel>
            <CLabel x={578} y={197} fill="#6b778a" size={9.5} weight={700}>
              (CYTOKINESIS)
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 12. IONIC & COVALENT BONDING DOT-AND-CROSS (NEW — NaCl & H2O)
       * ===================================================================*/
      case 'ionic-covalent-bonding': {
        const Cross: React.FC<{ x: number; y: number; color: string }> = ({ x, y, color }) => (
          <g stroke={color} strokeWidth="2" strokeLinecap="round">
            <line x1={x - 3.3} y1={y - 3.3} x2={x + 3.3} y2={y + 3.3} />
            <line x1={x + 3.3} y1={y - 3.3} x2={x - 3.3} y2={y + 3.3} />
          </g>
        );
        return (
          <svg
            viewBox="0 0 660 250"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Dot and cross diagrams comparing ionic bonding in sodium chloride and covalent bonding in water"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ coral: '#d14a70' }} />

            {/* Vertical divider */}
            <line x1="334" y1="16" x2="334" y2="236" stroke="#d5dde8" strokeWidth="1.6" strokeDasharray="5 5" />

            {/* LEFT: IONIC BONDING (NaCl) */}
            <PillHeader cx={166} cy={22} width={166} text="IONIC BONDING (NaCl)" bg="#fff2d9" stroke="#f2ba5a" color="#a86408" />

            {/* Electron transfer arc */}
            <path
              d="M 114 82 C 138 56, 174 56, 196 86"
              fill="none"
              stroke="#d14a70"
              strokeWidth="2.1"
              strokeDasharray="4 3"
              markerEnd={`url(#${uid}-coral)`}
            />
            <CLabel x={156} y={58} fill="#b8375d" size={9.5}>
              1 e⁻ TRANSFERRED
            </CLabel>

            {/* Na+ ion */}
            <g transform="translate(86 134)">
              {/* Square brackets */}
              <path d="M -42 -48 L -52 -48 L -52 48 L -42 48" fill="none" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 42 -48 L 52 -48 L 52 48 L 42 48" fill="none" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <CLabel x={60} y={-42} fill="#b56b09" size={14}>
                +
              </CLabel>
              {/* Shells */}
              <circle cx="0" cy="0" r="39" fill="none" stroke="#c99748" strokeWidth="1.8" />
              <circle cx="0" cy="0" r="24" fill="none" stroke="#d9b16e" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="14" fill="#ffe2ad" stroke="#d48415" strokeWidth="1.8" />
              <CLabel x={0} y={4.5} fill="#8a4f04" size={11.5}>
                Na
              </CLabel>
              {/* 2 inner + 8 outer amber dots */}
              {[
                [0, -24], [0, 24],
                [-4, -39], [4, -39],
                [-4, 39], [4, 39],
                [39, -4], [39, 4],
                [-39, -4], [-39, 4],
              ].map(([dx, dy], i) => (
                <circle key={`na-${i}`} cx={dx} cy={dy} r="2.8" fill="#d48415" />
              ))}
            </g>

            {/* Cl- ion */}
            <g transform="translate(242 134)">
              <path d="M -42 -48 L -52 -48 L -52 48 L -42 48" fill="none" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 42 -48 L 52 -48 L 52 48 L 42 48" fill="none" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <CLabel x={60} y={-42} fill="#1f7f6b" size={15}>
                −
              </CLabel>
              {/* Outer shell */}
              <circle cx="0" cy="0" r="39" fill="none" stroke="#3aa892" strokeWidth="1.9" />
              <circle cx="0" cy="0" r="15" fill="#bcf2e4" stroke="#26967f" strokeWidth="1.8" />
              <CLabel x={0} y={4.5} fill="#146353" size={11.5}>
                Cl
              </CLabel>
              {/* 7 mint crosses */}
              <Cross x={-4} y={-39} color="#1f7f6b" />
              <Cross x={5} y={-39} color="#1f7f6b" />
              <Cross x={-4} y={39} color="#1f7f6b" />
              <Cross x={5} y={39} color="#1f7f6b" />
              <Cross x={39} y={-4} color="#1f7f6b" />
              <Cross x={39} y={5} color="#1f7f6b" />
              <Cross x={-39} y={5} color="#1f7f6b" />
              {/* 1 transferred amber dot highlighted */}
              <circle cx="-39" cy="-5" r="5.5" fill="#fde3ea" opacity="0.9" />
              <circle cx="-39" cy="-5" r="3.4" fill="#d44d72" />
            </g>

            <CLabel x={166} y={214} fill="#475569" size={10.5}>
              METAL + NON-METAL
            </CLabel>
            <CLabel x={166} y={230} fill="#768499" size={9.5} weight={700}>
              STRONG ELECTROSTATIC ATTRACTION
            </CLabel>

            {/* RIGHT: COVALENT BONDING (H2O) */}
            <PillHeader cx={498} cy={22} width={174} text="COVALENT BONDING (H₂O)" bg="#e4f3ff" stroke="#7bc0f7" color="#1766ad" />

            <g transform="translate(498 122)">
              {/* Oxygen Outer Shell */}
              <circle cx="0" cy="-6" r="42" fill="#e6f4ff" fillOpacity="0.65" stroke="#2282d4" strokeWidth="2.1" />
              {/* Hydrogen Shells overlapping Oxygen */}
              <circle cx="-46" cy="30" r="28" fill="#f1e6fd" fillOpacity="0.6" stroke="#7d3ec4" strokeWidth="2" />
              <circle cx="46" cy="30" r="28" fill="#f1e6fd" fillOpacity="0.6" stroke="#7d3ec4" strokeWidth="2" />

              {/* Atom Cores */}
              <circle cx="0" cy="-6" r="14" fill="#c4e4fc" stroke="#1b74bf" strokeWidth="1.8" />
              <CLabel x={0} y={-2} fill="#104e85" size={12}>
                O
              </CLabel>
              <circle cx="-48" cy="32" r="11" fill="#e2cef9" stroke="#7133b8" strokeWidth="1.7" />
              <CLabel x={-48} y={36} fill="#52218c" size={11}>
                H
              </CLabel>
              <circle cx="48" cy="32" r="11" fill="#e2cef9" stroke="#7133b8" strokeWidth="1.7" />
              <CLabel x={48} y={36} fill="#52218c" size={11}>
                H
              </CLabel>

              {/* Lone pairs on Oxygen (4 blue dots) */}
              <circle cx="-18" cy="-42" r="3.1" fill="#186db5" />
              <circle cx="-8" cy="-46" r="3.1" fill="#186db5" />
              <circle cx="8" cy="-46" r="3.1" fill="#186db5" />
              <circle cx="18" cy="-42" r="3.1" fill="#186db5" />

              {/* Shared Electron Pairs in Overlap Lenses (dot + cross) */}
              <circle cx="-28" cy="14" r="3.2" fill="#186db5" />
              <Cross x={-21} y={22} color="#7133b8" />

              <circle cx="28" cy="14" r="3.2" fill="#186db5" />
              <Cross x={21} y={22} color="#7133b8" />

              {/* Leader to shared pair */}
              <path d="M 74 -34 C 58 -24, 42 -6, 31 10" fill="none" stroke="#186db5" strokeWidth="1.55" strokeLinecap="round" />
              <CLabel x={76} y={-40} anchor="middle" fill="#1766ad" size={9.5}>
                SHARED PAIR
              </CLabel>
            </g>

            <CLabel x={498} y={214} fill="#475569" size={10.5}>
              NON-METALS SHARE ELECTRONS
            </CLabel>
            <CLabel x={498} y={230} fill="#768499" size={9.5} weight={700}>
              FULL OUTER SHELLS ACHIEVED
            </CLabel>
          </svg>
        );
      }

      /* =====================================================================
       * 13. EXOTHERMIC & ENDOTHERMIC REACTION PROFILES (NEW)
       * ===================================================================*/
      case 'exothermic-endothermic':
        return (
          <svg
            viewBox="0 0 640 246"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Exothermic and endothermic reaction energy profile diagrams showing activation energy Ea and enthalpy change delta H"
          >
            <ArrowMarkerDefs
              prefix={uid}
              colors={{ slate: '#556478', amber: '#cc7c0e', coral: '#c93c63', blue: '#1b76c2' }}
            />

            {/* LEFT: EXOTHERMIC */}
            <PillHeader cx={170} cy={22} width={164} text="EXOTHERMIC REACTION" bg="#fdebf0" stroke="#f0a8bc" color="#b5375d" />

            {/* Axes */}
            <line x1="48" y1="204" x2="48" y2="48" stroke="#556478" strokeWidth="2.1" markerEnd={`url(#${uid}-slate)`} />
            <line x1="48" y1="204" x2="294" y2="204" stroke="#556478" strokeWidth="2.1" markerEnd={`url(#${uid}-slate)`} />
            <text
              x="28"
              y="128"
              textAnchor="middle"
              transform="rotate(-90 28 128)"
              fontFamily={FONT_LABEL}
              fontSize="10.5"
              fontWeight="800"
              letterSpacing="0.06em"
              fill="#556478"
            >
              ENERGY
            </text>
            <CLabel x={172} y={224} fill="#556478" size={9.5}>
              PROGRESS OF REACTION
            </CLabel>

            {/* Dashed Reactants Baseline */}
            <line x1="114" y1="112" x2="262" y2="112" stroke="#a6b3c4" strokeWidth="1.6" strokeDasharray="4 4" />

            {/* Reaction Energy Curve */}
            <path
              d="M 62 112 L 114 112 C 136 112, 142 62, 166 62 C 194 62, 198 172, 224 172 L 280 172"
              fill="none"
              stroke="#d95378"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <CLabel x={88} y={103} fill="#1f7f6b" size={9.5}>
              REACTANTS
            </CLabel>
            <CLabel x={256} y={189} fill="#6c31b0" size={9.5}>
              PRODUCTS
            </CLabel>

            {/* Ea Arrow */}
            <line x1="166" y1="110" x2="166" y2="68" stroke="#cc7c0e" strokeWidth="2.3" markerEnd={`url(#${uid}-amber)`} />
            <CLabel x={174} y={91} anchor="start" fill="#b36a08" size={10.5}>
              Ea
            </CLabel>

            {/* Delta H Down Arrow */}
            <line x1="244" y1="114" x2="244" y2="166" stroke="#c93c63" strokeWidth="2.3" markerEnd={`url(#${uid}-coral)`} />
            <CLabel x={252} y={136} anchor="start" fill="#b5375d" size={10}>
              ΔH &lt; 0
            </CLabel>
            <CLabel x={252} y={149} anchor="start" fill="#b5375d" size={8.5} weight={700}>
              RELEASED
            </CLabel>

            {/* RIGHT: ENDOTHERMIC */}
            <PillHeader cx={482} cy={22} width={172} text="ENDOTHERMIC REACTION" bg="#e4f3ff" stroke="#7bc0f7" color="#1766ad" />

            {/* Axes */}
            <line x1="360" y1="204" x2="360" y2="48" stroke="#556478" strokeWidth="2.1" markerEnd={`url(#${uid}-slate)`} />
            <line x1="360" y1="204" x2="606" y2="204" stroke="#556478" strokeWidth="2.1" markerEnd={`url(#${uid}-slate)`} />
            <text
              x="340"
              y="128"
              textAnchor="middle"
              transform="rotate(-90 340 128)"
              fontFamily={FONT_LABEL}
              fontSize="10.5"
              fontWeight="800"
              letterSpacing="0.06em"
              fill="#556478"
            >
              ENERGY
            </text>
            <CLabel x={484} y={224} fill="#556478" size={9.5}>
              PROGRESS OF REACTION
            </CLabel>

            {/* Dashed Reactants Baseline */}
            <line x1="426" y1="172" x2="574" y2="172" stroke="#a6b3c4" strokeWidth="1.6" strokeDasharray="4 4" />

            {/* Reaction Energy Curve */}
            <path
              d="M 374 172 L 426 172 C 450 172, 456 64, 482 64 C 504 64, 508 108, 534 108 L 592 108"
              fill="none"
              stroke="#2484d6"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <CLabel x={400} y={189} fill="#1f7f6b" size={9.5}>
              REACTANTS
            </CLabel>
            <CLabel x={568} y={99} fill="#6c31b0" size={9.5}>
              PRODUCTS
            </CLabel>

            {/* Ea Arrow */}
            <line x1="482" y1="170" x2="482" y2="70" stroke="#cc7c0e" strokeWidth="2.3" markerEnd={`url(#${uid}-amber)`} />
            <CLabel x={490} y={128} anchor="start" fill="#b36a08" size={10.5}>
              Ea
            </CLabel>

            {/* Delta H Up Arrow */}
            <line x1="556" y1="170" x2="556" y2="114" stroke="#1b76c2" strokeWidth="2.3" markerEnd={`url(#${uid}-blue)`} />
            <CLabel x={564} y={138} anchor="start" fill="#1766ad" size={10}>
              ΔH &gt; 0
            </CLabel>
            <CLabel x={564} y={151} anchor="start" fill="#1766ad" size={8.5} weight={700}>
              ABSORBED
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 14. REFLEX ARC (NEW — Sensory -> Relay CNS -> Motor + Synapse)
       * ===================================================================*/
      case 'reflex-arc':
        return (
          <svg
            viewBox="0 0 660 245"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Reflex arc pathway showing receptor, sensory neurone, relay neurone in spinal cord CNS, synapses, motor neurone, and effector muscle"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ blue: '#1d7ac7', coral: '#cf486d', purple: '#7d3ec4' }} />

            {/* SPINAL CORD (CNS) Cross-Section */}
            <g transform="translate(348 122)">
              <ellipse cx="0" cy="0" rx="80" ry="66" fill="#f5eefc" stroke="#8e54cf" strokeWidth="2.5" />
              {/* Butterfly grey-matter shape */}
              <path
                d="M -34 -36 C -16 -36, -12 -14, 0 -14 C 12 -14, 16 -36, 34 -36 C 46 -36, 42 -8, 22 0 C 42 8, 46 36, 34 36 C 16 36, 12 14, 0 14 C -12 14, -16 36, -34 36 C -46 36, -42 8, -22 0 C -42 -8, -46 -36, -34 -36 Z"
                fill="#e2cdfa"
                stroke="#a675e0"
                strokeWidth="1.6"
              />
            </g>

            {/* STIMULUS & RECEPTOR (Left) */}
            <g transform="translate(44 96)">
              {/* Warm flame/pin stimulus burst */}
              <path
                d="M 0 -18 L 5 -6 L 16 -10 L 8 0 L 16 10 L 4 6 L 0 18 L -5 6 L -16 10 L -8 0 L -16 -10 L -5 -6 Z"
                fill="#ffd68a"
                stroke="#d96b27"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </g>
            {/* Mint Receptor Pad */}
            <rect x="74" y="76" width="40" height="40" rx="14" fill="#bcf2e4" stroke="#269980" strokeWidth="2.4" />
            <circle cx="94" cy="96" r="8" fill="#7be0c8" stroke="#1f7f6b" strokeWidth="1.6" />

            {/* SENSORY NEURONE (Top Blue Pathway) */}
            <path
              d="M 114 94 C 154 76, 198 64, 248 70 C 282 74, 304 86, 318 96"
              fill="none"
              stroke="#2080cf"
              strokeWidth="3.4"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-blue)`}
            />
            {/* Dorsal root ganglion cell body offshoot */}
            <line x1="216" y1="68" x2="216" y2="54" stroke="#2080cf" strokeWidth="2.8" />
            <circle cx="216" cy="48" r="9.5" fill="#c7e6fe" stroke="#2080cf" strokeWidth="2.2" />

            {/* SYNAPSE 1 Highlight Glow */}
            <circle cx="326" cy="100" r="10" fill="#ffe7ad" stroke="#d98916" strokeWidth="1.8" strokeDasharray="3 2" />

            {/* RELAY NEURONE (Inside CNS, Purple) */}
            <path
              d="M 334 104 C 348 112, 358 124, 368 136"
              fill="none"
              stroke="#7d3ec4"
              strokeWidth="3.2"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-purple)`}
            />
            <circle cx="350" cy="116" r="6" fill="#dec8f8" stroke="#7d3ec4" strokeWidth="1.8" />

            {/* SYNAPSE 2 Highlight Glow */}
            <circle cx="375" cy="143" r="10" fill="#ffe7ad" stroke="#d98916" strokeWidth="1.8" strokeDasharray="3 2" />

            {/* MOTOR NEURONE (Bottom Coral-Pink Pathway) */}
            <circle cx="384" cy="150" r="8" fill="#fab8cb" stroke="#cf486d" strokeWidth="2" />
            <path
              d="M 392 154 C 426 172, 474 176, 526 164"
              fill="none"
              stroke="#cf486d"
              strokeWidth="3.4"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-coral)`}
            />

            {/* EFFECTOR (MUSCLE) on Right */}
            <g transform="translate(578 156)">
              <path
                d="M -46 6 C -32 -16, 18 -20, 48 -4 C 54 0, 54 12, 48 16 C 18 28, -32 24, -46 6 Z"
                fill="#ffd3c9"
                stroke="#cc544e"
                strokeWidth="2.4"
              />
              <path d="M -26 4 C -6 -6, 18 -6, 36 4" fill="none" stroke="#cf6761" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M -22 12 C -4 4, 16 4, 32 12" fill="none" stroke="#cf6761" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* Curved Labels */}
            <CLabel x={76} y={142} fill="#1f7f6b" size={10.5}>
              STIMULUS →
            </CLabel>
            <CLabel x={76} y={157} fill="#1f7f6b" size={10.5}>
              RECEPTOR
            </CLabel>

            <CLabel x={198} y={24} fill="#1766ad" size={11}>
              SENSORY NEURONE
            </CLabel>

            <CLabel x={348} y={32} fill="#6a2eb0" size={11}>
              RELAY NEURONE (CNS)
            </CLabel>
            <CLabel x={348} y={47} fill="#7e6699" size={9.5} weight={700}>
              SPINAL CORD
            </CLabel>

            {/* Synapse curved leader */}
            <path d="M 484 82 C 446 82, 412 108, 384 136" fill="none" stroke="#c97a0e" strokeWidth="1.65" strokeLinecap="round" />
            <CLabel x={490} y={86} anchor="start" fill="#b36a08" size={11}>
              SYNAPSE GAP
            </CLabel>

            <CLabel x={442} y={208} fill="#b5375d" size={11}>
              MOTOR NEURONE
            </CLabel>

            <CLabel x={578} y={208} fill="#b5443e" size={11}>
              EFFECTOR
            </CLabel>
            <CLabel x={578} y={223} fill="#7a5c5a" size={9.5} weight={700}>
              (MUSCLE / GLAND)
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 15. FORCES FREE-BODY & SUVAT VELOCITY-TIME GRAPH (NEW)
       * ===================================================================*/
      case 'forces-free-body':
        return (
          <svg
            viewBox="0 0 650 244"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Free-body force vector diagram with resultant force and SUVAT velocity-time graph"
          >
            <ArrowMarkerDefs
              prefix={uid}
              colors={{ teal: '#239680', purple: '#7d3ec4', blue: '#1d7ac7', coral: '#d14a70', slate: '#556478' }}
            />

            {/* Vertical divider */}
            <line x1="316" y1="16" x2="316" y2="230" stroke="#d5dde8" strokeWidth="1.6" strokeDasharray="5 5" />

            {/* LEFT: FREE-BODY DIAGRAM */}
            <PillHeader cx={154} cy={22} width={186} text="FREE-BODY FORCES" bg="#e6faf3" stroke="#7bdcc1" color="#1a7d69" />

            {/* Dashed surface */}
            <line x1="46" y1="149" x2="266" y2="149" stroke="#a6b3c4" strokeWidth="1.8" strokeDasharray="5 4" />

            {/* Block */}
            <rect x="120" y="97" width="68" height="50" rx="11" fill="#cfe9fe" stroke="#2282d4" strokeWidth="2.4" />
            <CLabel x={154} y={127} fill="#104e85" size={13}>
              2 kg
            </CLabel>

            {/* Normal Reaction (Up) */}
            <line x1="154" y1="97" x2="154" y2="58" stroke="#239680" strokeWidth="2.8" markerEnd={`url(#${uid}-teal)`} />
            <CLabel x={154} y={50} fill="#1b7f6c" size={9.5}>
              NORMAL (20 N)
            </CLabel>

            {/* Weight (Down) */}
            <line x1="154" y1="147" x2="154" y2="184" stroke="#7d3ec4" strokeWidth="2.8" markerEnd={`url(#${uid}-purple)`} />
            <CLabel x={154} y={199} fill="#682eb0" size={9.5}>
              WEIGHT (20 N)
            </CLabel>

            {/* Thrust (Right, longer) */}
            <line x1="188" y1="122" x2="282" y2="122" stroke="#1d7ac7" strokeWidth="3.2" markerEnd={`url(#${uid}-blue)`} />
            <CLabel x={242} y={111} fill="#1766ad" size={9.5}>
              THRUST (14 N)
            </CLabel>

            {/* Drag (Left, shorter) */}
            <line x1="120" y1="122" x2="66" y2="122" stroke="#d14a70" strokeWidth="2.8" markerEnd={`url(#${uid}-coral)`} />
            <CLabel x={74} y={111} fill="#b5375d" size={9.5}>
              DRAG (6 N)
            </CLabel>

            {/* Resultant Summary */}
            <PillHeader
              cx={154}
              cy={224}
              width={254}
              text="RESULTANT F = 8 N → · a = 4 m/s²"
              bg="#edf6ff"
              stroke="#8ec6f7"
              color="#145c9e"
            />

            {/* RIGHT: SUVAT VELOCITY-TIME GRAPH */}
            <PillHeader cx={486} cy={22} width={196} text="VELOCITY–TIME (SUVAT)" bg="#f2e8fd" stroke="#c398f0" color="#682eb0" />

            {/* Shaded displacement trapezium */}
            <polygon points="376,192 376,144 574,72 574,192" fill="#d5f5eb" opacity="0.78" />

            {/* Dashed guides for u, v, t */}
            <line x1="376" y1="72" x2="574" y2="72" stroke="#99a8ba" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="574" y1="72" x2="574" y2="192" stroke="#99a8ba" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Axes */}
            <line x1="376" y1="192" x2="376" y2="48" stroke="#556478" strokeWidth="2.1" markerEnd={`url(#${uid}-slate)`} />
            <line x1="376" y1="192" x2="614" y2="192" stroke="#556478" strokeWidth="2.1" markerEnd={`url(#${uid}-slate)`} />

            {/* Velocity Slope Line */}
            <line x1="376" y1="144" x2="574" y2="72" stroke="#7d3ec4" strokeWidth="3.3" strokeLinecap="round" />
            <circle cx="376" cy="144" r="4.5" fill="#7d3ec4" />
            <circle cx="574" cy="72" r="4.5" fill="#7d3ec4" />

            {/* Axis Ticks & Labels */}
            <CLabel x={364} y={148} anchor="end" fill="#682eb0" size={12}>
              u
            </CLabel>
            <CLabel x={364} y={76} anchor="end" fill="#682eb0" size={12}>
              v
            </CLabel>
            <CLabel x={574} y={208} fill="#556478" size={11.5}>
              t
            </CLabel>
            <text
              x="342"
              y="122"
              textAnchor="middle"
              transform="rotate(-90 342 122)"
              fontFamily={FONT_LABEL}
              fontSize="10"
              fontWeight="800"
              fill="#556478"
            >
              VELOCITY (m/s)
            </text>
            <CLabel x={494} y={226} fill="#556478" size={9.5}>
              TIME (s)
            </CLabel>

            {/* Slope & Area Callouts */}
            <CLabel x={464} y={62} fill="#682eb0" size={9.8}>
              GRADIENT = a = (v − u) / t
            </CLabel>
            <CLabel x={488} y={150} fill="#187865" size={10}>
              AREA = DISPLACEMENT (s)
            </CLabel>
            <CLabel x={488} y={166} fill="#268572" size={9.5} weight={700}>
              s = ½(u + v)t
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 16. MULTI-STORE MODEL OF MEMORY (NEW — A-Level Psychology)
       * ===================================================================*/
      case 'multi-store-memory':
        return (
          <svg
            viewBox="0 0 660 246"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Atkinson and Shiffrin Multi-Store Model of Memory flowchart showing Sensory Register, Short-Term Memory with rehearsal loop, and Long-Term Memory"
          >
            <ArrowMarkerDefs
              prefix={uid}
              colors={{ blue: '#1d7ac7', teal: '#229680', purple: '#7d3ec4', coral: '#d15674', slate: '#5b687a' }}
            />

            <PillHeader
              cx={330}
              cy={20}
              width={298}
              text="ATKINSON & SHIFFRIN (1968) MULTI-STORE MODEL"
              bg="#f3eafd"
              stroke="#c59ef0"
              color="#682eb0"
            />

            {/* Environmental Stimuli Arrow */}
            <line x1="12" y1="120" x2="54" y2="120" stroke="#5b687a" strokeWidth="2.3" markerEnd={`url(#${uid}-slate)`} />
            <CLabel x={32} y={108} fill="#525e70" size={9}>
              STIMULI
            </CLabel>

            {/* STORE 1: Sensory Register */}
            <rect x="60" y="84" width="136" height="72" rx="14" fill="#fff3d9" stroke="#d98916" strokeWidth="2.4" />
            <CLabel x={128} y={110} fill="#9c5c06" size={11}>
              SENSORY
            </CLabel>
            <CLabel x={128} y={125} fill="#9c5c06" size={11}>
              REGISTER
            </CLabel>
            <CLabel x={128} y={144} fill="#8a6d43" size={9} weight={700}>
              &lt;0.5 s · Modality-specific
            </CLabel>

            {/* Attention Arrow (SR -> STM) */}
            <line x1="198" y1="120" x2="254" y2="120" stroke="#1d7ac7" strokeWidth="2.5" markerEnd={`url(#${uid}-blue)`} />
            <CLabel x={226} y={109} fill="#1766ad" size={9.5}>
              ATTENTION
            </CLabel>

            {/* Maintenance Rehearsal Loop above STM */}
            <path
              d="M 366 84 C 366 50, 304 50, 304 79"
              fill="none"
              stroke="#229680"
              strokeWidth="2.4"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-teal)`}
            />
            <CLabel x={335} y={48} fill="#1a7d69" size={9.5}>
              MAINTENANCE REHEARSAL
            </CLabel>

            {/* STORE 2: Short-Term Memory (STM) */}
            <rect x="260" y="84" width="150" height="72" rx="14" fill="#dff1fe" stroke="#2282d4" strokeWidth="2.4" />
            <CLabel x={335} y={110} fill="#145a99" size={11}>
              SHORT-TERM
            </CLabel>
            <CLabel x={335} y={125} fill="#145a99" size={11}>
              MEMORY (STM)
            </CLabel>
            <CLabel x={335} y={144} fill="#466c8f" size={9} weight={700}>
              7±2 items · 18–30 s · Acoustic
            </CLabel>

            {/* Encoding Arrow (STM -> LTM) */}
            <line x1="412" y1="106" x2="492" y2="106" stroke="#7d3ec4" strokeWidth="2.4" markerEnd={`url(#${uid}-purple)`} />
            <CLabel x={452} y={96} fill="#682eb0" size={9.3}>
              ENCODING
            </CLabel>

            {/* Retrieval Arrow (LTM -> STM) */}
            <line x1="496" y1="136" x2="416" y2="136" stroke="#229680" strokeWidth="2.4" markerEnd={`url(#${uid}-teal)`} />
            <CLabel x={456} y={152} fill="#1a7d69" size={9.3}>
              RETRIEVAL
            </CLabel>

            {/* STORE 3: Long-Term Memory (LTM) */}
            <rect x="498" y="84" width="148" height="72" rx="14" fill="#f0e4fc" stroke="#7d3ec4" strokeWidth="2.4" />
            <CLabel x={572} y={110} fill="#5c289c" size={11}>
              LONG-TERM
            </CLabel>
            <CLabel x={572} y={125} fill="#5c289c" size={11}>
              MEMORY (LTM)
            </CLabel>
            <CLabel x={572} y={144} fill="#6e538f" size={9} weight={700}>
              Unlimited · Lifetime · Semantic
            </CLabel>

            {/* Forgetting Pathways (Dashed coral downward arrows) */}
            <line x1="128" y1="158" x2="128" y2="196" stroke="#d15674" strokeWidth="1.9" strokeDasharray="4 3" markerEnd={`url(#${uid}-coral)`} />
            <CLabel x={128} y={214} fill="#b5375d" size={9.5}>
              DECAY
            </CLabel>

            <line x1="335" y1="158" x2="335" y2="196" stroke="#d15674" strokeWidth="1.9" strokeDasharray="4 3" markerEnd={`url(#${uid}-coral)`} />
            <CLabel x={335} y={214} fill="#b5375d" size={9.5}>
              DISPLACEMENT / DECAY
            </CLabel>

            <line x1="572" y1="158" x2="572" y2="196" stroke="#d15674" strokeWidth="1.9" strokeDasharray="4 3" markerEnd={`url(#${uid}-coral)`} />
            <CLabel x={572} y={214} fill="#b5375d" size={9.5}>
              INTERFERENCE /
            </CLabel>
            <CLabel x={572} y={228} fill="#b5375d" size={9.5}>
              RETRIEVAL FAILURE
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 17. SYNAPTIC TRANSMISSION (NEW — A-Level Biology & Psychology)
       * ===================================================================*/
      case 'synaptic-transmission':
        return (
          <svg
            viewBox="0 0 620 250"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Synaptic transmission diagram showing presynaptic neurone, synaptic vesicles, neurotransmitter diffusion across synaptic cleft, and postsynaptic receptors"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ amber: '#d68816', purple: '#7d3ec4', blue: '#1d7ac7' }} />

            {/* PRESYNAPTIC NEURONE KNOB (Top) */}
            <path
              d="M 264 8 L 264 40 C 216 54, 202 92, 218 118 C 232 134, 286 132, 298 130 C 304 128, 305 114, 312 114 C 319 114, 320 128, 326 130 C 340 132, 392 134, 404 118 C 418 92, 404 54, 356 40 L 356 8"
              fill="#e4f3ff"
              stroke="#2282d4"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* Action Potential Arrow */}
            <line x1="310" y1="14" x2="310" y2="48" stroke="#d68816" strokeWidth="2.8" markerEnd={`url(#${uid}-amber)`} />

            {/* Ca2+ influx arrow into right side of knob */}
            <path d="M 418 74 L 392 78" stroke="#1d7ac7" strokeWidth="2.2" markerEnd={`url(#${uid}-blue)`} />

            {/* Synaptic Vesicles containing purple neurotransmitters */}
            {[
              { cx: 262, cy: 84, r: 15 },
              { cx: 356, cy: 80, r: 15 },
              { cx: 306, cy: 84, r: 13 },
            ].map((v, i) => (
              <g key={i}>
                <circle cx={v.cx} cy={v.cy} r={v.r} fill="#ffe4ad" stroke="#d48415" strokeWidth="2" />
                <circle cx={v.cx - 4} cy={v.cy - 3} r="2.7" fill="#813cc7" />
                <circle cx={v.cx + 4} cy={v.cy - 2} r="2.7" fill="#813cc7" />
                <circle cx={v.cx} cy={v.cy + 4} r="2.7" fill="#813cc7" />
              </g>
            ))}

            {/* Neurotransmitters diffusing across Synaptic Cleft */}
            {[
              [312, 125], [304, 140], [322, 142], [286, 152], [312, 156], [338, 152],
              [262, 158], [358, 158],
            ].map(([nx, ny], i) => (
              <circle key={`nt-${i}`} cx={nx} cy={ny} r="3.4" fill="#843cc9" stroke="#5b2294" strokeWidth="1" />
            ))}
            {/* Subtle diffusion direction arrow */}
            <line
              x1="234"
              y1="140"
              x2="234"
              y2="164"
              stroke="#7d3ec4"
              strokeWidth="1.8"
              strokeDasharray="3 2.5"
              markerEnd={`url(#${uid}-purple)`}
            />

            {/* POSTSYNAPTIC NEURONE (Bottom) */}
            <path
              d="M 188 242 C 196 196, 238 178, 310 178 C 382 178, 424 196, 432 242"
              fill="#e2faf2"
              stroke="#269980"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* Complementary Postsynaptic Receptor Sites (4 coral U-cups) */}
            {[
              { x: 246, y: 186, rot: -14, bound: false },
              { x: 288, y: 179, rot: -4, bound: true },
              { x: 332, y: 179, rot: 4, bound: true },
              { x: 374, y: 186, rot: 14, bound: false },
            ].map((rec, i) => (
              <g key={i} transform={`translate(${rec.x} ${rec.y}) rotate(${rec.rot})`}>
                <path
                  d="M -9 -10 L -9 4 C -9 10, 9 10, 9 4 L 9 -10 L 4 -10 L 4 0 C 4 4, -4 4, -4 0 L -4 -10 Z"
                  fill="#fab8cb"
                  stroke="#cf486d"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                {rec.bound && <circle cx="0" cy="-4" r="3.6" fill="#843cc9" stroke="#5b2294" strokeWidth="1" />}
              </g>
            ))}

            {/* LEFT CURVED LEADER LABELS */}
            <path d="M 176 34 C 216 34, 256 34, 298 34" fill="none" stroke="#c97b0c" strokeWidth="1.55" strokeLinecap="round" />
            <CLabel x={170} y={38} anchor="end" fill="#b36a08" size={10.5}>
              ACTION POTENTIAL
            </CLabel>

            <path d="M 176 84 C 204 84, 224 84, 244 84" fill="none" stroke="#c97b0c" strokeWidth="1.55" strokeLinecap="round" />
            <CLabel x={170} y={88} anchor="end" fill="#b36a08" size={10.5}>
              SYNAPTIC VESICLE
            </CLabel>

            <path d="M 176 132 C 194 132, 206 126, 218 122" fill="none" stroke="#1d7ac7" strokeWidth="1.55" strokeLinecap="round" />
            <CLabel x={170} y={131} anchor="end" fill="#1766ad" size={10}>
              PRESYNAPTIC
            </CLabel>
            <CLabel x={170} y={144} anchor="end" fill="#1766ad" size={10}>
              MEMBRANE
            </CLabel>

            <path d="M 176 196 C 204 196, 220 192, 236 188" fill="none" stroke="#cf486d" strokeWidth="1.55" strokeLinecap="round" />
            <CLabel x={170} y={200} anchor="end" fill="#b5375d" size={10.5}>
              RECEPTOR SITE
            </CLabel>

            {/* RIGHT CURVED LEADER LABELS */}
            <CLabel x={426} y={77} anchor="start" fill="#1766ad" size={10.5}>
              Ca²⁺ INFLUX
            </CLabel>

            <path d="M 442 124 C 406 124, 376 134, 344 148" fill="none" stroke="#7d3ec4" strokeWidth="1.55" strokeLinecap="round" />
            <CLabel x={448} y={128} anchor="start" fill="#682eb0" size={10.5}>
              NEUROTRANSMITTERS
            </CLabel>

            <path d="M 442 162 C 414 162, 396 160, 376 160" fill="none" stroke="#556478" strokeWidth="1.55" strokeLinecap="round" />
            <CLabel x={448} y={166} anchor="start" fill="#4f5b6b" size={10.5}>
              SYNAPTIC CLEFT
            </CLabel>

            <path d="M 442 208 C 424 208, 412 206, 400 204" fill="none" stroke="#228e79" strokeWidth="1.55" strokeLinecap="round" />
            <CLabel x={448} y={206} anchor="start" fill="#1b7f6c" size={10}>
              POSTSYNAPTIC
            </CLabel>
            <CLabel x={448} y={219} anchor="start" fill="#1b7f6c" size={10}>
              NEURONE
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 18. PHOTOSYNTHESIS CHLOROPLAST (NEW — Light-Dependent & Calvin Cycle)
       * ===================================================================*/
      case 'photosynthesis-chloroplast':
        return (
          <svg
            viewBox="0 0 650 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Chloroplast photosynthesis diagram showing light-dependent reaction in thylakoid grana and Calvin cycle in the stroma"
          >
            <ArrowMarkerDefs
              prefix={uid}
              colors={{ amber: '#d68816', blue: '#1d7ac7', teal: '#229680', purple: '#7d3ec4', coral: '#cf486d', slate: '#5b687a' }}
            />

            {/* Chloroplast Double Membrane Envelope */}
            <ellipse cx="325" cy="128" rx="258" ry="86" fill="#d0f4da" stroke="#2a944a" strokeWidth="2.8" />
            <ellipse cx="325" cy="128" rx="248" ry="76" fill="#f1fcf4" stroke="#53bd72" strokeWidth="1.8" />

            {/* Double Membrane label at top center */}
            <path d="M 325 26 L 325 41" fill="none" stroke="#238742" strokeWidth="1.6" strokeLinecap="round" />
            <CLabel x={325} y={19} fill="#1f7a3b" size={10}>
              DOUBLE MEMBRANE
            </CLabel>

            {/* LEFT: Thylakoid Grana (Light-Dependent Reaction) */}
            {/* Connecting Lamellae */}
            <line x1="176" y1="112" x2="212" y2="112" stroke="#228540" strokeWidth="3.2" />
            <line x1="176" y1="138" x2="212" y2="138" stroke="#228540" strokeWidth="3.2" />

            {/* Granum Stack 1 */}
            {[94, 110, 126, 142, 158].map((y, i) => (
              <rect
                key={`g1-${i}`}
                x="128"
                y={y}
                width="52"
                height="13"
                rx="6.5"
                fill="#8be3a4"
                stroke="#228540"
                strokeWidth="1.9"
              />
            ))}
            {/* Granum Stack 2 */}
            {[102, 118, 134, 150].map((y, i) => (
              <rect
                key={`g2-${i}`}
                x="208"
                y={y}
                width="50"
                height="13"
                rx="6.5"
                fill="#8be3a4"
                stroke="#228540"
                strokeWidth="1.9"
              />
            ))}

            {/* Wavy Golden Light Arrows striking Thylakoids */}
            <path
              d="M 80 34 Q 90 48, 86 58 T 106 78 L 122 92"
              fill="none"
              stroke="#e09012"
              strokeWidth="2.5"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-amber)`}
            />
            <CLabel x={62} y={32} fill="#b87008" size={10.5}>
              LIGHT
            </CLabel>

            {/* H2O In -> O2 Out */}
            <path
              d="M 70 186 C 96 184, 114 176, 128 164"
              fill="none"
              stroke="#1d7ac7"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-blue)`}
            />
            <PillHeader cx={46} cy={188} width={44} text="H₂O" bg="#e4f3ff" stroke="#7bc0f7" color="#1766ad" />

            <path
              d="M 164 90 C 172 68, 182 52, 194 40"
              fill="none"
              stroke="#229680"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-teal)`}
            />
            <PillHeader cx={206} cy={28} width={42} text="O₂" bg="#e6faf3" stroke="#7bdcc1" color="#1a7d69" />

            {/* CENTER SHUTTLE ARROWS: ATP + Reduced NADP <-> ADP + Pi + NADP */}
            <path
              d="M 272 106 C 314 96, 356 96, 404 106"
              fill="none"
              stroke="#7d3ec4"
              strokeWidth="2.4"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-purple)`}
            />
            <CLabel x={338} y={88} fill="#682eb0" size={9.5}>
              ATP + REDUCED NADP
            </CLabel>

            <path
              d="M 406 154 C 358 164, 316 164, 272 154"
              fill="none"
              stroke="#5b687a"
              strokeWidth="2.2"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-slate)`}
            />
            <CLabel x={338} y={176} fill="#525e70" size={9}>
              ADP + Pi + NADP
            </CLabel>

            {/* RIGHT: Stroma & Calvin Cycle */}
            <g transform="translate(470 128)">
              <circle cx="0" cy="0" r="46" fill="#f3eafd" opacity="0.8" />
              {/* Circular Cycle Arrows */}
              <path
                d="M -28 -26 A 38 38 0 0 1 28 -26"
                fill="none"
                stroke="#7d3ec4"
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#${uid}-purple)`}
              />
              <path
                d="M 34 -12 A 38 38 0 0 1 12 36"
                fill="none"
                stroke="#7d3ec4"
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#${uid}-purple)`}
              />
              <path
                d="M -6 37 A 38 38 0 0 1 -34 -14"
                fill="none"
                stroke="#7d3ec4"
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#${uid}-purple)`}
              />
              <CLabel x={0} y={-4} fill="#5c289c" size={10.5}>
                CALVIN
              </CLabel>
              <CLabel x={0} y={11} fill="#5c289c" size={10.5}>
                CYCLE
              </CLabel>
            </g>

            {/* CO2 In -> Glucose Out */}
            <path
              d="M 564 42 C 542 54, 520 70, 502 88"
              fill="none"
              stroke="#cf486d"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-coral)`}
            />
            <PillHeader cx={586} cy={32} width={46} text="CO₂" bg="#fdebf0" stroke="#f0a8bc" color="#b5375d" />

            <path
              d="M 504 166 C 524 182, 544 192, 566 198"
              fill="none"
              stroke="#d68816"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-amber)`}
            />
            <PillHeader cx={596} cy={204} width={76} text="GLUCOSE" bg="#fff2d9" stroke="#f2ba5a" color="#a86408" />

            {/* Bottom Region Captions */}
            <CLabel x={196} y={234} fill="#1f7a3b" size={10}>
              THYLAKOIDS (LIGHT-DEPENDENT)
            </CLabel>
            <CLabel x={468} y={234} fill="#682eb0" size={10}>
              STROMA (LIGHT-INDEPENDENT)
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 19. QUADRATIC GRAPH (Parabola, vertex, roots, y-intercept, symmetry)
       * ===================================================================*/
      case 'quadratic-graph':
        return (
          <svg
            viewBox="0 0 640 246"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Quadratic graph showing a parabola, turning point vertex, x-intercept roots, y-intercept, and dashed axis of symmetry"
          >
            <ArrowMarkerDefs
              prefix={uid}
              colors={{
                slate: '#556478',
                purple: '#7d3ec4',
                coral: '#d95378',
                teal: '#229680',
              }}
            />

            {/* Subtle coordinate grid */}
            <g stroke="#e6edf5" strokeWidth="1">
              {[100, 140, 180, 220, 260, 300, 340].map((gx) => (
                <line key={`qx-${gx}`} x1={gx} y1={34} x2={gx} y2={220} />
              ))}
              {[68, 100, 132, 164, 196].map((gy) => (
                <line key={`qy-${gy}`} x1={74} y1={gy} x2={382} y2={gy} />
              ))}
            </g>

            {/* Coordinate axes */}
            <line
              x1="68"
              y1="164"
              x2="388"
              y2="164"
              stroke="#556478"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-slate)`}
            />
            <line
              x1="140"
              y1="224"
              x2="140"
              y2="28"
              stroke="#556478"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-slate)`}
            />
            <CLabel x={398} y={168} fill="#4f5b6b" size={12}>
              x
            </CLabel>
            <CLabel x={140} y={19} fill="#4f5b6b" size={12}>
              y
            </CLabel>

            {/* Dashed Axis of Symmetry */}
            <line
              x1="240"
              y1="42"
              x2="240"
              y2="224"
              stroke="#9a6ce0"
              strokeWidth="1.8"
              strokeDasharray="5 4"
            />
            <CLabel x={240} y={34} fill="#682eb0" size={9.5}>
              AXIS OF SYMMETRY
            </CLabel>

            {/* Exact Parabola passing through (140,100), (180,164), (240,200), (300,164) */}
            <path
              d="M 120 56 Q 240 344 360 56"
              fill="none"
              stroke="#2282d4"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Key Feature Points */}
            <circle cx="140" cy="100" r="5.5" fill="#229680" stroke="#ffffff" strokeWidth="2" />
            <CLabel x={128} y={96} anchor="end" fill="#1a7d69" size={9.5}>
              y-INTERCEPT
            </CLabel>
            <CLabel x={128} y={108} anchor="end" fill="#1a7d69" size={8.5} weight={700}>
              (0, c)
            </CLabel>

            <circle cx="180" cy="164" r="5.5" fill="#d95378" stroke="#ffffff" strokeWidth="2" />
            <circle cx="300" cy="164" r="5.5" fill="#d95378" stroke="#ffffff" strokeWidth="2" />
            <CLabel x={180} y={150} fill="#b5375d" size={9.5}>
              ROOT
            </CLabel>
            <CLabel x={300} y={150} fill="#b5375d" size={9.5}>
              ROOT
            </CLabel>

            <circle cx="240" cy="200" r="6" fill="#7d3ec4" stroke="#ffffff" strokeWidth="2" />
            <CLabel x={240} y={238} fill="#5c289c" size={9.5}>
              VERTEX (TURNING POINT)
            </CLabel>

            {/* Right-side summary panel */}
            <rect
              x="420"
              y="26"
              width="200"
              height="194"
              rx="14"
              fill="#f8fbff"
              stroke="#c4ddf7"
              strokeWidth="1.8"
            />
            <PillHeader
              cx={520}
              cy={50}
              width={162}
              text="y = ax² + bx + c"
              bg="#e4f3ff"
              stroke="#7bc0f7"
              color="#145a99"
            />

            <rect x="436" y="76" width="168" height="36" rx="10" fill="#fdebf0" stroke="#f0a8bc" strokeWidth="1.4" />
            <CLabel x={520} y={92} fill="#b5375d" size={9.5}>
              ROOTS (x-INTERCEPTS)
            </CLabel>
            <CLabel x={520} y={105} fill="#5b687a" size={8.5} weight={700}>
              Solve ax² + bx + c = 0
            </CLabel>

            <rect x="436" y="122" width="168" height="36" rx="10" fill="#effcf8" stroke="#7bdcc1" strokeWidth="1.4" />
            <CLabel x={520} y={138} fill="#1a7d69" size={9.5}>
              y-INTERCEPT
            </CLabel>
            <CLabel x={520} y={151} fill="#5b687a" size={8.5} weight={700}>
              Set x = 0 → y = c
            </CLabel>

            <rect x="436" y="168" width="168" height="36" rx="10" fill="#f3eafd" stroke="#c59ef0" strokeWidth="1.4" />
            <CLabel x={520} y={184} fill="#5c289c" size={9.5}>
              TURNING POINT
            </CLabel>
            <CLabel x={520} y={197} fill="#5b687a" size={8.5} weight={700}>
              a(x + p)² + q → (−p, q)
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 20. RIGHT-ANGLED TRIANGLE TRIGONOMETRY (SOHCAHTOA & Pythagoras)
       * ===================================================================*/
      case 'right-triangle-trig':
        return (
          <svg
            viewBox="0 0 640 246"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Right-angled triangle showing Opposite, Adjacent, and Hypotenuse sides relative to angle theta, with SOHCAHTOA and Pythagoras formulas"
          >
            {/* Triangle Fill */}
            <polygon points="74,200 300,200 300,52" fill="#f8fbff" stroke="none" />

            {/* Right-angle marker */}
            <path
              d="M 280 200 L 280 180 L 300 180"
              fill="#e4f3ff"
              stroke="#556478"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Angle theta arc */}
            <path
              d="M 118 200 A 44 44 0 0 0 110 176"
              fill="none"
              stroke="#7d3ec4"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <CLabel x={132} y={188} fill="#5c289c" size={14}>
              θ
            </CLabel>

            {/* Colour-coded sides */}
            <line
              x1="74"
              y1="200"
              x2="300"
              y2="52"
              stroke="#d95378"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <line
              x1="300"
              y1="52"
              x2="300"
              y2="200"
              stroke="#229680"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <line
              x1="74"
              y1="200"
              x2="300"
              y2="200"
              stroke="#2282d4"
              strokeWidth="3.4"
              strokeLinecap="round"
            />

            {/* Vertex Dots */}
            <circle cx="74" cy="200" r="4.5" fill="#556478" />
            <circle cx="300" cy="200" r="4.5" fill="#556478" />
            <circle cx="300" cy="52" r="4.5" fill="#556478" />

            {/* Side Labels */}
            <g transform="translate(172 110) rotate(-33)">
              <CLabel x={0} y={0} fill="#b5375d" size={11}>
                HYPOTENUSE (H)
              </CLabel>
            </g>
            <CLabel x={312} y={122} anchor="start" fill="#1a7d69" size={10.5}>
              OPPOSITE
            </CLabel>
            <CLabel x={312} y={136} anchor="start" fill="#1a7d69" size={9.5} weight={700}>
              (O)
            </CLabel>
            <CLabel x={187} y={224} fill="#145a99" size={11}>
              ADJACENT (A)
            </CLabel>

            {/* Right-hand Formula Panel */}
            <rect
              x="404"
              y="22"
              width="216"
              height="204"
              rx="14"
              fill="#fafbfd"
              stroke="#d5dfec"
              strokeWidth="1.8"
            />
            <PillHeader
              cx={512}
              cy={44}
              width={162}
              text="SOH · CAH · TOA"
              bg="#f3eafd"
              stroke="#c59ef0"
              color="#5c289c"
            />

            <rect x="422" y="68" width="180" height="32" rx="10" fill="#effcf8" stroke="#7bdcc1" strokeWidth="1.5" />
            <CLabel x={512} y={88} fill="#1a7d69" size={11.5}>
              sin θ = O ÷ H
            </CLabel>

            <rect x="422" y="108" width="180" height="32" rx="10" fill="#e4f3ff" stroke="#7bc0f7" strokeWidth="1.5" />
            <CLabel x={512} y={128} fill="#145a99" size={11.5}>
              cos θ = A ÷ H
            </CLabel>

            <rect x="422" y="148" width="180" height="32" rx="10" fill="#fdebf0" stroke="#f0a8bc" strokeWidth="1.5" />
            <CLabel x={512} y={168} fill="#b5375d" size={11.5}>
              tan θ = O ÷ A
            </CLabel>

            <rect x="422" y="188" width="180" height="28" rx="10" fill="#fff3d9" stroke="#f2ba5a" strokeWidth="1.5" />
            <CLabel x={512} y={206} fill="#9c5c06" size={10.5}>
              PYTHAGORAS: a² + b² = c²
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 21. SUPPLY & DEMAND EQUILIBRIUM (Curves, P*, Q*, outward shift)
       * ===================================================================*/
      case 'supply-demand-equilibrium':
        return (
          <svg
            viewBox="0 0 640 246"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Supply and demand diagram showing equilibrium price and quantity and a rightward shift in demand to a new equilibrium"
          >
            <ArrowMarkerDefs
              prefix={uid}
              colors={{
                slate: '#556478',
                purple: '#7d3ec4',
                teal: '#229680',
                blue: '#2282d4',
              }}
            />

            {/* Axes */}
            <line
              x1="94"
              y1="208"
              x2="94"
              y2="28"
              stroke="#556478"
              strokeWidth="2.4"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-slate)`}
            />
            <line
              x1="94"
              y1="208"
              x2="394"
              y2="208"
              stroke="#556478"
              strokeWidth="2.4"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-slate)`}
            />
            <CLabel x={82} y={24} anchor="end" fill="#4f5b6b" size={10.5}>
              PRICE (P)
            </CLabel>
            <CLabel x={392} y={230} anchor="end" fill="#4f5b6b" size={10.5}>
              QUANTITY (Q)
            </CLabel>

            {/* Dashed Projections for E1 (226, 126) and E2 (251, 111) */}
            <line x1="94" y1="126" x2="226" y2="126" stroke="#a6b3c4" strokeWidth="1.6" strokeDasharray="4 4" />
            <line x1="226" y1="126" x2="226" y2="208" stroke="#a6b3c4" strokeWidth="1.6" strokeDasharray="4 4" />
            <line x1="94" y1="111" x2="251" y2="111" stroke="#b694e8" strokeWidth="1.6" strokeDasharray="4 4" />
            <line x1="251" y1="111" x2="251" y2="208" stroke="#b694e8" strokeWidth="1.6" strokeDasharray="4 4" />

            <CLabel x={84} y={130} anchor="end" fill="#145a99" size={10}>
              P*
            </CLabel>
            <CLabel x={84} y={114} anchor="end" fill="#682eb0" size={10}>
              P₂
            </CLabel>
            <CLabel x={226} y={224} fill="#145a99" size={10}>
              Q*
            </CLabel>
            <CLabel x={253} y={224} fill="#682eb0" size={10}>
              Q₂
            </CLabel>

            {/* Supply Curve S */}
            <line
              x1="126"
              y1="186"
              x2="346"
              y2="54"
              stroke="#229680"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
            <CLabel x={356} y={56} anchor="start" fill="#1a7d69" size={11.5}>
              S
            </CLabel>

            {/* Demand Curve D1 */}
            <line
              x1="126"
              y1="66"
              x2="326"
              y2="186"
              stroke="#2282d4"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
            <CLabel x={328} y={199} fill="#145a99" size={11}>
              D₁
            </CLabel>

            {/* Shifted Demand Curve D2 */}
            <line
              x1="176"
              y1="66"
              x2="376"
              y2="186"
              stroke="#7d3ec4"
              strokeWidth="3.1"
              strokeLinecap="round"
              strokeDasharray="7 4"
            />
            <CLabel x={380} y={199} fill="#5c289c" size={11}>
              D₂
            </CLabel>

            {/* Outward Shift Arrow */}
            <line
              x1="288"
              y1="158"
              x2="326"
              y2="158"
              stroke="#7d3ec4"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-purple)`}
            />

            {/* Equilibrium Dots */}
            <circle cx="226" cy="126" r="5.5" fill="#2282d4" stroke="#ffffff" strokeWidth="2" />
            <CLabel x={215} y={120} anchor="end" fill="#145a99" size={9.5}>
              E₁
            </CLabel>

            <circle cx="251" cy="111" r="6" fill="#7d3ec4" stroke="#ffffff" strokeWidth="2" />
            <CLabel x={262} y={106} anchor="start" fill="#5c289c" size={9.5}>
              E₂
            </CLabel>

            {/* Right-hand explanation panel */}
            <rect
              x="418"
              y="26"
              width="202"
              height="194"
              rx="14"
              fill="#f8fbff"
              stroke="#c4ddf7"
              strokeWidth="1.8"
            />
            <PillHeader
              cx={519}
              cy={50}
              width={168}
              text="MARKET EQUILIBRIUM"
              bg="#effcf8"
              stroke="#7bdcc1"
              color="#1a7d69"
            />

            <rect x="434" y="76" width="170" height="40" rx="10" fill="#e4f3ff" stroke="#7bc0f7" strokeWidth="1.4" />
            <CLabel x={519} y={92} fill="#145a99" size={9.5}>
              E₁ (P*, Q*)
            </CLabel>
            <CLabel x={519} y={106} fill="#5b687a" size={8.5} weight={700}>
              Quantity demanded = supplied
            </CLabel>

            <rect x="434" y="126" width="170" height="40" rx="10" fill="#f3eafd" stroke="#c59ef0" strokeWidth="1.4" />
            <CLabel x={519} y={142} fill="#5c289c" size={9.5}>
              SHIFT D₁ → D₂
            </CLabel>
            <CLabel x={519} y={156} fill="#5b687a" size={8.5} weight={700}>
              Higher demand raises P & Q
            </CLabel>

            <rect x="434" y="176" width="170" height="30" rx="10" fill="#fff3d9" stroke="#f2ba5a" strokeWidth="1.4" />
            <CLabel x={519} y={195} fill="#9c5c06" size={9}>
              EXTENSION ALONG S TO E₂
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 22. PRODUCTION POSSIBILITY CURVE (PPC / PPF)
       * ===================================================================*/
      case 'production-possibility-curve':
        return (
          <svg
            viewBox="0 0 640 246"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Production possibility curve showing efficient point on the curve, inefficient point inside, unattainable point outside, and an outward growth shift"
          >
            <ArrowMarkerDefs
              prefix={uid}
              colors={{
                slate: '#556478',
                purple: '#7d3ec4',
              }}
            />

            {/* Soft area under PPC1 */}
            <path d="M 96 68 Q 272 72 296 208 L 96 208 Z" fill="#effcf8" opacity="0.85" />

            {/* Axes */}
            <line
              x1="96"
              y1="208"
              x2="96"
              y2="24"
              stroke="#556478"
              strokeWidth="2.4"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-slate)`}
            />
            <line
              x1="96"
              y1="208"
              x2="394"
              y2="208"
              stroke="#556478"
              strokeWidth="2.4"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-slate)`}
            />
            <CLabel x={88} y={20} anchor="end" fill="#4f5b6b" size={9.5}>
              CAPITAL
            </CLabel>
            <CLabel x={88} y={32} anchor="end" fill="#4f5b6b" size={9.5}>
              GOODS
            </CLabel>
            <CLabel x={392} y={230} anchor="end" fill="#4f5b6b" size={10}>
              CONSUMER GOODS
            </CLabel>

            {/* PPC1 Curve */}
            <path
              d="M 96 68 Q 272 72 296 208"
              fill="none"
              stroke="#229680"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <CLabel x={286} y={196} anchor="end" fill="#1a7d69" size={10}>
              PPC₁
            </CLabel>

            {/* Outward Shift PPC2 Curve */}
            <path
              d="M 96 42 Q 332 46 356 208"
              fill="none"
              stroke="#7d3ec4"
              strokeWidth="2.6"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />
            <CLabel x={368} y={196} fill="#5c289c" size={10}>
              PPC₂
            </CLabel>

            {/* Growth Arrow */}
            <line
              x1="246"
              y1="118"
              x2="282"
              y2="92"
              stroke="#7d3ec4"
              strokeWidth="2.2"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-purple)`}
            />

            {/* Key Points: A (Efficient), B (Inefficient), C (Unattainable) */}
            <circle cx="224" cy="99" r="5.5" fill="#229680" stroke="#ffffff" strokeWidth="2" />
            <CLabel x={212} y={94} anchor="end" fill="#1a7d69" size={10.5}>
              A
            </CLabel>

            <circle cx="166" cy="158" r="5.5" fill="#d98916" stroke="#ffffff" strokeWidth="2" />
            <CLabel x={178} y={162} anchor="start" fill="#9c5c06" size={10.5}>
              B
            </CLabel>

            <circle cx="322" cy="78" r="5.5" fill="#d95378" stroke="#ffffff" strokeWidth="2" />
            <CLabel x={334} y={82} anchor="start" fill="#b5375d" size={10.5}>
              C
            </CLabel>

            {/* Right-hand Key Panel */}
            <rect
              x="418"
              y="22"
              width="202"
              height="204"
              rx="14"
              fill="#fafbfd"
              stroke="#d5dfec"
              strokeWidth="1.8"
            />
            <PillHeader
              cx={519}
              cy={44}
              width={168}
              text="PPC FRONTIER KEY"
              bg="#effcf8"
              stroke="#7bdcc1"
              color="#1a7d69"
            />

            <rect x="434" y="66" width="170" height="32" rx="9" fill="#effcf8" stroke="#7bdcc1" strokeWidth="1.4" />
            <CLabel x={519} y={80} fill="#1a7d69" size={9.5}>
              A — EFFICIENT
            </CLabel>
            <CLabel x={519} y={92} fill="#5b687a" size={8.2} weight={700}>
              All resources fully employed
            </CLabel>

            <rect x="434" y="106" width="170" height="32" rx="9" fill="#fff3d9" stroke="#f2ba5a" strokeWidth="1.4" />
            <CLabel x={519} y={120} fill="#9c5c06" size={9.5}>
              B — INEFFICIENT
            </CLabel>
            <CLabel x={519} y={132} fill="#5b687a" size={8.2} weight={700}>
              Spare capacity / unemployment
            </CLabel>

            <rect x="434" y="146" width="170" height="32" rx="9" fill="#fdebf0" stroke="#f0a8bc" strokeWidth="1.4" />
            <CLabel x={519} y={160} fill="#b5375d" size={9.5}>
              C — UNATTAINABLE
            </CLabel>
            <CLabel x={519} y={172} fill="#5b687a" size={8.2} weight={700}>
              Beyond current PPC₁ limit
            </CLabel>

            <rect x="434" y="186" width="170" height="28" rx="9" fill="#f3eafd" stroke="#c59ef0" strokeWidth="1.4" />
            <CLabel x={519} y={204} fill="#5c289c" size={8.8}>
              PPC₁ → PPC₂: ECONOMIC GROWTH
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 23. VON NEUMANN CPU & FDE ARCHITECTURE (CU, ALU, Registers, RAM, Buses)
       * ===================================================================*/
      case 'cpu-fde-architecture':
        return (
          <svg
            viewBox="0 0 660 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Von Neumann CPU architecture showing Control Unit, ALU, registers PC, MAR, MDR, ACC, Main Memory RAM, and Address, Data, and Control buses"
          >
            <ArrowMarkerDefs
              prefix={uid}
              colors={{
                blue: '#2282d4',
                teal: '#229680',
                coral: '#d95378',
                purple: '#7d3ec4',
              }}
            />

            {/* CPU Outer Box */}
            <rect
              x="20"
              y="22"
              width="374"
              height="208"
              rx="14"
              fill="#f8fbff"
              stroke="#7bc0f7"
              strokeWidth="2.2"
            />
            <PillHeader
              cx={207}
              cy={22}
              width={196}
              text="CPU (VON NEUMANN)"
              bg="#e4f3ff"
              stroke="#2282d4"
              color="#145a99"
            />

            {/* Control Unit */}
            <rect x="38" y="48" width="154" height="68" rx="12" fill="#f3eafd" stroke="#9b66db" strokeWidth="1.8" />
            <CLabel x={115} y={76} fill="#5c289c" size={11.5}>
              CONTROL UNIT
            </CLabel>
            <CLabel x={115} y={93} fill="#682eb0" size={9} weight={700}>
              Fetches & decodes
            </CLabel>
            <CLabel x={115} y={105} fill="#682eb0" size={9} weight={700}>
              instructions (CU)
            </CLabel>

            {/* ALU */}
            <rect x="38" y="136" width="154" height="74" rx="12" fill="#effcf8" stroke="#2da892" strokeWidth="1.8" />
            <CLabel x={115} y={165} fill="#1a7d69" size={11.5}>
              ALU
            </CLabel>
            <CLabel x={115} y={182} fill="#1f7f6b" size={9} weight={700}>
              Arithmetic & logic
            </CLabel>
            <CLabel x={115} y={195} fill="#1f7f6b" size={9} weight={700}>
              operations
            </CLabel>

            {/* Registers Column */}
            <rect x="212" y="48" width="164" height="162" rx="12" fill="#ffffff" stroke="#a4d5fa" strokeWidth="1.6" />
            <CLabel x={294} y={66} fill="#145a99" size={10}>
              CPU REGISTERS
            </CLabel>

            <rect x="224" y="76" width="140" height="26" rx="8" fill="#e4f3ff" stroke="#7bc0f7" strokeWidth="1.3" />
            <CLabel x={294} y={93} fill="#145a99" size={9.5}>
              PC — Next address
            </CLabel>

            <rect x="224" y="108" width="140" height="26" rx="8" fill="#e4f3ff" stroke="#7bc0f7" strokeWidth="1.3" />
            <CLabel x={294} y={125} fill="#145a99" size={9.5}>
              MAR — Memory addr
            </CLabel>

            <rect x="224" y="140" width="140" height="26" rx="8" fill="#effcf8" stroke="#7bdcc1" strokeWidth="1.3" />
            <CLabel x={294} y={157} fill="#1a7d69" size={9.5}>
              MDR — Data / instr
            </CLabel>

            <rect x="224" y="172" width="140" height="26" rx="8" fill="#fff3d9" stroke="#f2ba5a" strokeWidth="1.3" />
            <CLabel x={294} y={189} fill="#9c5c06" size={9.5}>
              ACC — ALU result
            </CLabel>

            {/* System Buses between CPU (x=394) and RAM (x=518) */}
            <line
              x1="398"
              y1="78"
              x2="512"
              y2="78"
              stroke="#2282d4"
              strokeWidth="2.8"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-blue)`}
            />
            <CLabel x={456} y={68} fill="#145a99" size={9}>
              ADDRESS BUS
            </CLabel>

            <line
              x1="402"
              y1="128"
              x2="512"
              y2="128"
              stroke="#229680"
              strokeWidth="2.8"
              strokeLinecap="round"
              markerStart={`url(#${uid}-teal)`}
              markerEnd={`url(#${uid}-teal)`}
            />
            <CLabel x={456} y={118} fill="#1a7d69" size={9}>
              DATA BUS
            </CLabel>

            <line
              x1="402"
              y1="178"
              x2="512"
              y2="178"
              stroke="#d95378"
              strokeWidth="2.8"
              strokeLinecap="round"
              markerStart={`url(#${uid}-coral)`}
              markerEnd={`url(#${uid}-coral)`}
            />
            <CLabel x={456} y={168} fill="#b5375d" size={9}>
              CONTROL BUS
            </CLabel>

            {/* Main Memory (RAM) Box */}
            <rect
              x="518"
              y="38"
              width="122"
              height="176"
              rx="14"
              fill="#fff8eb"
              stroke="#f2ba5a"
              strokeWidth="2.2"
            />
            <PillHeader
              cx={579}
              cy={38}
              width={102}
              text="MAIN RAM"
              bg="#fff3d9"
              stroke="#d98916"
              color="#9c5c06"
            />
            {[
              { y: 66, label: '0001  LOAD 5' },
              { y: 98, label: '0002  ADD 6' },
              { y: 130, label: '0003  STORE 7' },
              { y: 162, label: '0005  DATA: 12' },
            ].map((slot) => (
              <g key={slot.label}>
                <rect
                  x="530"
                  y={slot.y}
                  width="98"
                  height="24"
                  rx="6"
                  fill="#ffffff"
                  stroke="#f2cf8d"
                  strokeWidth="1.2"
                />
                <CLabel x={579} y={slot.y + 15.5} fill="#7d4a07" size={8.4} weight={700}>
                  {slot.label}
                </CLabel>
              </g>
            ))}
            <CLabel x={579} y={204} fill="#9c5c06" size={8.2} weight={700}>
              STORES DATA & PROG
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 24. LOGIC GATES & TRUTH TABLES (AND, OR, NOT)
       * ===================================================================*/
      case 'logic-gates-truth':
        return (
          <svg
            viewBox="0 0 660 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Standard AND, OR, and NOT logic gate symbols with inputs A and B, output Q, and corresponding truth tables"
          >
            {/* PANEL 1: AND GATE */}
            <rect x="16" y="14" width="198" height="222" rx="14" fill="#effcf8" stroke="#7bdcc1" strokeWidth="1.8" />
            <PillHeader cx={115} cy={34} width={128} text="AND (A · B)" bg="#d9f7ee" stroke="#229680" color="#1a7d69" />

            {/* AND Gate Symbol */}
            <line x1="56" y1="68" x2="88" y2="68" stroke="#556478" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="56" y1="94" x2="88" y2="94" stroke="#556478" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="138" y1="81" x2="170" y2="81" stroke="#556478" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M 88 58 L 116 58 A 23 23 0 0 1 116 104 L 88 104 Z"
              fill="#ffffff"
              stroke="#229680"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <CLabel x={46} y={72} fill="#4f5b6b" size={10}>
              A
            </CLabel>
            <CLabel x={46} y={98} fill="#4f5b6b" size={10}>
              B
            </CLabel>
            <CLabel x={180} y={85} fill="#1a7d69" size={10.5}>
              Q
            </CLabel>

            {/* AND Truth Table */}
            <rect x="44" y="120" width="142" height="102" rx="9" fill="#ffffff" stroke="#bcebd9" strokeWidth="1.4" />
            <rect x="44" y="120" width="142" height="22" rx="9" fill="#d9f7ee" />
            <CLabel x={70} y={135} fill="#1a7d69" size={9.5}>
              A
            </CLabel>
            <CLabel x={115} y={135} fill="#1a7d69" size={9.5}>
              B
            </CLabel>
            <CLabel x={160} y={135} fill="#1a7d69" size={9.5}>
              Q
            </CLabel>
            {[
              ['0', '0', '0'],
              ['0', '1', '0'],
              ['1', '0', '0'],
              ['1', '1', '1'],
            ].map(([a, b, q], i) => (
              <g key={`and-${i}`}>
                {q === '1' && <rect x="48" y={145 + i * 19} width="134" height="17" rx="4" fill="#d9f7ee" />}
                <CLabel x={70} y={157 + i * 19} fill="#4f5b6b" size={9.5} weight={700}>
                  {a}
                </CLabel>
                <CLabel x={115} y={157 + i * 19} fill="#4f5b6b" size={9.5} weight={700}>
                  {b}
                </CLabel>
                <CLabel x={160} y={157 + i * 19} fill={q === '1' ? '#1a7d69' : '#64748b'} size={9.5}>
                  {q}
                </CLabel>
              </g>
            ))}

            {/* PANEL 2: OR GATE */}
            <rect x="231" y="14" width="198" height="222" rx="14" fill="#edf7ff" stroke="#7bc0f7" strokeWidth="1.8" />
            <PillHeader cx={330} cy={34} width={128} text="OR (A + B)" bg="#d9eeff" stroke="#2282d4" color="#145a99" />

            {/* OR Gate Symbol */}
            <line x1="271" y1="68" x2="306" y2="68" stroke="#556478" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="271" y1="94" x2="306" y2="94" stroke="#556478" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="356" y1="81" x2="385" y2="81" stroke="#556478" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M 298 58 Q 312 81 298 104 Q 334 104 358 81 Q 334 58 298 58 Z"
              fill="#ffffff"
              stroke="#2282d4"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <CLabel x={261} y={72} fill="#4f5b6b" size={10}>
              A
            </CLabel>
            <CLabel x={261} y={98} fill="#4f5b6b" size={10}>
              B
            </CLabel>
            <CLabel x={395} y={85} fill="#145a99" size={10.5}>
              Q
            </CLabel>

            {/* OR Truth Table */}
            <rect x="259" y="120" width="142" height="102" rx="9" fill="#ffffff" stroke="#b8dcfb" strokeWidth="1.4" />
            <rect x="259" y="120" width="142" height="22" rx="9" fill="#d9eeff" />
            <CLabel x={285} y={135} fill="#145a99" size={9.5}>
              A
            </CLabel>
            <CLabel x={330} y={135} fill="#145a99" size={9.5}>
              B
            </CLabel>
            <CLabel x={375} y={135} fill="#145a99" size={9.5}>
              Q
            </CLabel>
            {[
              ['0', '0', '0'],
              ['0', '1', '1'],
              ['1', '0', '1'],
              ['1', '1', '1'],
            ].map(([a, b, q], i) => (
              <g key={`or-${i}`}>
                {q === '1' && <rect x="263" y={145 + i * 19} width="134" height="17" rx="4" fill="#e4f3ff" />}
                <CLabel x={285} y={157 + i * 19} fill="#4f5b6b" size={9.5} weight={700}>
                  {a}
                </CLabel>
                <CLabel x={330} y={157 + i * 19} fill="#4f5b6b" size={9.5} weight={700}>
                  {b}
                </CLabel>
                <CLabel x={375} y={157 + i * 19} fill={q === '1' ? '#145a99' : '#64748b'} size={9.5}>
                  {q}
                </CLabel>
              </g>
            ))}

            {/* PANEL 3: NOT GATE */}
            <rect x="446" y="14" width="198" height="222" rx="14" fill="#f6effe" stroke="#c59ef0" strokeWidth="1.8" />
            <PillHeader cx={545} cy={34} width={128} text="NOT (¬A)" bg="#eadbfd" stroke="#7d3ec4" color="#5c289c" />

            {/* NOT Gate Symbol */}
            <line x1="486" y1="81" x2="518" y2="81" stroke="#556478" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="572" y1="81" x2="600" y2="81" stroke="#556478" strokeWidth="2.2" strokeLinecap="round" />
            <polygon
              points="518,58 560,81 518,104"
              fill="#ffffff"
              stroke="#7d3ec4"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <circle cx="566" cy="81" r="5.5" fill="#ffffff" stroke="#7d3ec4" strokeWidth="2.4" />
            <CLabel x={476} y={85} fill="#4f5b6b" size={10}>
              A
            </CLabel>
            <CLabel x={610} y={85} fill="#5c289c" size={10.5}>
              Q
            </CLabel>

            {/* NOT Truth Table */}
            <rect x="484" y="120" width="122" height="72" rx="9" fill="#ffffff" stroke="#d9c1f5" strokeWidth="1.4" />
            <rect x="484" y="120" width="122" height="22" rx="9" fill="#eadbfd" />
            <CLabel x={516} y={135} fill="#5c289c" size={9.5}>
              A
            </CLabel>
            <CLabel x={574} y={135} fill="#5c289c" size={9.5}>
              Q
            </CLabel>
            <rect x="488" y="146" width="114" height="19" rx="4" fill="#f3eafd" />
            <CLabel x={516} y={159} fill="#4f5b6b" size={9.5} weight={700}>
              0
            </CLabel>
            <CLabel x={574} y={159} fill="#5c289c" size={9.5}>
              1
            </CLabel>
            <CLabel x={516} y={181} fill="#4f5b6b" size={9.5} weight={700}>
              1
            </CLabel>
            <CLabel x={574} y={181} fill="#64748b" size={9.5}>
              0
            </CLabel>
            <CLabel x={545} y={214} fill="#682eb0" size={8.8} weight={700}>
              INVERTS SINGLE INPUT
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 25. TECTONIC PLATE MARGINS (Destructive, Constructive, Conservative)
       * ===================================================================*/
      case 'tectonic-plate-margins':
        return (
          <svg
            viewBox="0 0 660 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Three tectonic plate margins: destructive subduction boundary, constructive diverging boundary, and conservative sliding fault boundary"
          >
            <ArrowMarkerDefs
              prefix={uid}
              colors={{
                coral: '#d95378',
                teal: '#229680',
                blue: '#2282d4',
                amber: '#d98916',
                purple: '#7d3ec4',
              }}
            />

            {/* PANEL 1: DESTRUCTIVE */}
            <rect x="16" y="14" width="198" height="222" rx="14" fill="#fff9fa" stroke="#f0a8bc" strokeWidth="1.8" />
            <PillHeader cx={115} cy={34} width={132} text="DESTRUCTIVE" bg="#fdebf0" stroke="#d95378" color="#b5375d" />

            {/* Mantle base */}
            <rect x="26" y="138" width="178" height="58" rx="8" fill="#ffe9c7" />
            {/* Subducting oceanic plate */}
            <path
              d="M 26 112 L 104 112 L 146 184 L 126 192 L 94 132 L 26 132 Z"
              fill="#c8e5fc"
              stroke="#2282d4"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Continental plate + volcano */}
            <path
              d="M 108 112 L 142 112 L 160 80 L 178 112 L 204 112 L 204 142 L 116 142 Z"
              fill="#e9d8fc"
              stroke="#7d3ec4"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Rising magma plume */}
            <path d="M 148 164 Q 158 134 160 88" fill="none" stroke="#d95378" strokeWidth="3" strokeLinecap="round" />
            {/* Converging Arrows */}
            <line x1="36" y1="92" x2="80" y2="92" stroke="#2282d4" strokeWidth="2.4" markerEnd={`url(#${uid}-blue)`} />
            <line x1="196" y1="68" x2="158" y2="68" stroke="#7d3ec4" strokeWidth="2.4" markerEnd={`url(#${uid}-purple)`} />
            <CLabel x={62} y={125} fill="#145a99" size={8} weight={700}>
              OCEANIC
            </CLabel>
            <CLabel x={162} y={131} fill="#5c289c" size={8} weight={700}>
              CONT.
            </CLabel>
            <CLabel x={115} y={214} fill="#b5375d" size={8.6} weight={700}>
              SUBDUCTION · VOLCANOES
            </CLabel>
            <CLabel x={115} y={226} fill="#5b687a" size={8} weight={700}>
              &amp; STRONG EARTHQUAKES
            </CLabel>

            {/* PANEL 2: CONSTRUCTIVE */}
            <rect x="231" y="14" width="198" height="222" rx="14" fill="#f4fdf9" stroke="#7bdcc1" strokeWidth="1.8" />
            <PillHeader cx={330} cy={34} width={142} text="CONSTRUCTIVE" bg="#d9f7ee" stroke="#229680" color="#1a7d69" />

            {/* Mantle base */}
            <rect x="241" y="138" width="178" height="58" rx="8" fill="#ffe9c7" />
            {/* Left & Right diverging plates */}
            <rect x="241" y="108" width="70" height="28" rx="4" fill="#c8e5fc" stroke="#2282d4" strokeWidth="2" />
            <rect x="349" y="108" width="70" height="28" rx="4" fill="#c8e5fc" stroke="#2282d4" strokeWidth="2" />
            {/* Rising Magma & Mid-Ocean Ridge */}
            <path
              d="M 311 136 L 320 96 L 330 88 L 340 96 L 349 136 Z"
              fill="#ffd6df"
              stroke="#d95378"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <line x1="330" y1="184" x2="330" y2="112" stroke="#d95378" strokeWidth="2.5" markerEnd={`url(#${uid}-coral)`} />
            {/* Diverging Arrows */}
            <line x1="298" y1="86" x2="256" y2="86" stroke="#229680" strokeWidth="2.4" markerEnd={`url(#${uid}-teal)`} />
            <line x1="362" y1="86" x2="404" y2="86" stroke="#229680" strokeWidth="2.4" markerEnd={`url(#${uid}-teal)`} />
            <CLabel x={330} y={191} fill="#b5375d" size={8} weight={700}>
              MAGMA RISES
            </CLabel>
            <CLabel x={330} y={214} fill="#1a7d69" size={8.6} weight={700}>
              PLATES DIVERGE · NEW CRUST
            </CLabel>
            <CLabel x={330} y={226} fill="#5b687a" size={8} weight={700}>
              SHIELD VOLCANOES
            </CLabel>

            {/* PANEL 3: CONSERVATIVE */}
            <rect x="446" y="14" width="198" height="222" rx="14" fill="#f4f9ff" stroke="#7bc0f7" strokeWidth="1.8" />
            <PillHeader cx={545} cy={34} width={142} text="CONSERVATIVE" bg="#d9eeff" stroke="#2282d4" color="#145a99" />

            {/* Two Sliding Plates (plan view) */}
            <rect x="462" y="66" width="76" height="122" rx="8" fill="#e4f3ff" stroke="#2282d4" strokeWidth="2" />
            <rect x="552" y="66" width="76" height="122" rx="8" fill="#f3eafd" stroke="#7d3ec4" strokeWidth="2" />
            {/* Fault Line */}
            <path
              d="M 545 62 L 541 88 L 549 114 L 541 140 L 549 166 L 545 192"
              fill="none"
              stroke="#d98916"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Pressure / Focus Ring */}
            <circle cx="545" cy="127" r="12" fill="#fff3d9" stroke="#d95378" strokeWidth="2" strokeDasharray="3 2" />
            <circle cx="545" cy="127" r="4" fill="#d95378" />
            {/* Parallel Opposite Arrows */}
            <line x1="500" y1="158" x2="500" y2="96" stroke="#2282d4" strokeWidth="2.6" markerEnd={`url(#${uid}-blue)`} />
            <line x1="590" y1="96" x2="590" y2="158" stroke="#7d3ec4" strokeWidth="2.6" markerEnd={`url(#${uid}-purple)`} />
            <CLabel x={545} y={214} fill="#145a99" size={8.6} weight={700}>
              PLATES SLIDE · FRICTION
            </CLabel>
            <CLabel x={545} y={226} fill="#5b687a" size={8} weight={700}>
              EARTHQUAKES ONLY (NO MAGMA)
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 26. BREAK-EVEN CHART (FC, TC, TR, BEP, Profit/Loss, Margin of Safety)
       * ===================================================================*/
      case 'break-even-chart':
        return (
          <svg
            viewBox="0 0 640 246"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Break-even chart showing Fixed Costs, Total Costs, Total Revenue, Break-Even Point, shaded Loss and Profit zones, and Margin of Safety"
          >
            <ArrowMarkerDefs
              prefix={uid}
              colors={{
                slate: '#556478',
                purple: '#7d3ec4',
              }}
            />

            {/* Shaded Loss & Profit Zones */}
            <polygon points="88,206 88,158 248,126" fill="#fdebf0" opacity="0.78" />
            <polygon points="248,126 408,94 408,46" fill="#d9f7ee" opacity="0.78" />

            {/* Axes */}
            <line
              x1="88"
              y1="206"
              x2="88"
              y2="24"
              stroke="#556478"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-slate)`}
            />
            <line
              x1="88"
              y1="206"
              x2="424"
              y2="206"
              stroke="#556478"
              strokeWidth="2.3"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-slate)`}
            />
            <CLabel x={80} y={22} anchor="end" fill="#4f5b6b" size={9.5}>
              COSTS /
            </CLabel>
            <CLabel x={80} y={34} anchor="end" fill="#4f5b6b" size={9.5}>
              REV (£)
            </CLabel>
            <CLabel x={422} y={226} anchor="end" fill="#4f5b6b" size={9.5}>
              OUTPUT (UNITS)
            </CLabel>

            {/* Fixed Costs (FC) */}
            <line
              x1="88"
              y1="158"
              x2="408"
              y2="158"
              stroke="#d98916"
              strokeWidth="2.4"
              strokeDasharray="6 4"
            />
            <CLabel x={412} y={162} anchor="start" fill="#9c5c06" size={9.5}>
              FC
            </CLabel>

            {/* Total Costs (TC) */}
            <line x1="88" y1="158" x2="408" y2="94" stroke="#d95378" strokeWidth="3" strokeLinecap="round" />
            <CLabel x={412} y={98} anchor="start" fill="#b5375d" size={9.5}>
              TC
            </CLabel>

            {/* Total Revenue (TR) */}
            <line x1="88" y1="206" x2="408" y2="46" stroke="#229680" strokeWidth="3" strokeLinecap="round" />
            <CLabel x={412} y={50} anchor="start" fill="#1a7d69" size={9.5}>
              TR
            </CLabel>

            {/* Zone Captions */}
            <CLabel x={148} y={166} fill="#b5375d" size={9}>
              LOSS
            </CLabel>
            <CLabel x={364} y={84} fill="#1a7d69" size={9}>
              PROFIT
            </CLabel>

            {/* BEP Vertical & Actual Output Vertical */}
            <line x1="248" y1="126" x2="248" y2="206" stroke="#7d3ec4" strokeWidth="1.7" strokeDasharray="4 3" />
            <line x1="348" y1="76" x2="348" y2="206" stroke="#a6b3c4" strokeWidth="1.5" strokeDasharray="4 3" />

            {/* Margin of Safety Bracket */}
            <line
              x1="254"
              y1="194"
              x2="342"
              y2="194"
              stroke="#7d3ec4"
              strokeWidth="2.1"
              markerStart={`url(#${uid}-purple)`}
              markerEnd={`url(#${uid}-purple)`}
            />
            <CLabel x={298} y={186} fill="#5c289c" size={8.5}>
              MARGIN OF SAFETY
            </CLabel>
            <CLabel x={248} y={220} fill="#5c289c" size={8.8}>
              BEP
            </CLabel>
            <CLabel x={348} y={220} fill="#4f5b6b" size={8.5} weight={700}>
              ACTUAL
            </CLabel>

            {/* Break-Even Point Dot */}
            <circle cx="248" cy="126" r="6" fill="#7d3ec4" stroke="#ffffff" strokeWidth="2" />
            <CLabel x={244} y={114} anchor="end" fill="#5c289c" size={9.5}>
              BREAK-EVEN (TR = TC)
            </CLabel>

            {/* Right-hand Summary Card */}
            <rect
              x="442"
              y="26"
              width="182"
              height="194"
              rx="14"
              fill="#fafbfd"
              stroke="#d5dfec"
              strokeWidth="1.8"
            />
            <PillHeader
              cx={533}
              cy={50}
              width={154}
              text="KEY FORMULAS"
              bg="#f3eafd"
              stroke="#c59ef0"
              color="#5c289c"
            />

            <rect x="454" y="76" width="158" height="44" rx="10" fill="#effcf8" stroke="#7bdcc1" strokeWidth="1.4" />
            <CLabel x={533} y={93} fill="#1a7d69" size={9.2}>
              BREAK-EVEN OUTPUT
            </CLabel>
            <CLabel x={533} y={108} fill="#5b687a" size={8.2} weight={700}>
              Fixed Costs ÷ (P − VC)
            </CLabel>

            <rect x="454" y="130" width="158" height="36" rx="10" fill="#f3eafd" stroke="#c59ef0" strokeWidth="1.4" />
            <CLabel x={533} y={145} fill="#5c289c" size={9.2}>
              MARGIN OF SAFETY
            </CLabel>
            <CLabel x={533} y={158} fill="#5b687a" size={8.2} weight={700}>
              Actual Output − BEP
            </CLabel>

            <rect x="454" y="176" width="158" height="30" rx="10" fill="#fff3d9" stroke="#f2ba5a" strokeWidth="1.4" />
            <CLabel x={533} y={195} fill="#9c5c06" size={8.4}>
              TC = FC + (VC × Output)
            </CLabel>
          </svg>
        );

      /* =====================================================================
       * 27. PRODUCT LIFE CYCLE & EXTENSION STRATEGIES
       * ===================================================================*/
      case 'product-life-cycle':
        return (
          <svg
            viewBox="0 0 640 246"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Product Life Cycle diagram showing Development, Introduction, Growth, Maturity, Decline, and an Extension Strategy curve"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ slate: '#556478', teal: '#229680', purple: '#7d3ec4' }} />

            {/* Stage bands */}
            <rect x="74" y="30" width="52" height="174" fill="#f3f5f8" opacity="0.65" />
            <rect x="126" y="30" width="66" height="174" fill="#edf7ff" opacity="0.65" />
            <rect x="192" y="30" width="76" height="174" fill="#effcf8" opacity="0.65" />
            <rect x="268" y="30" width="84" height="174" fill="#fff8eb" opacity="0.65" />
            <rect x="352" y="30" width="76" height="174" fill="#fdebf0" opacity="0.65" />

            {/* Axes */}
            <line x1="74" y1="204" x2="74" y2="24" stroke="#556478" strokeWidth="2.3" markerEnd={`url(#${uid}-slate)`} />
            <line x1="74" y1="204" x2="434" y2="204" stroke="#556478" strokeWidth="2.3" markerEnd={`url(#${uid}-slate)`} />
            <CLabel x={66} y={24} anchor="end" fill="#4f5b6b" size={9.5}>SALES</CLabel>
            <CLabel x={66} y={36} anchor="end" fill="#4f5b6b" size={9.5}>REV (£)</CLabel>
            <CLabel x={432} y={224} anchor="end" fill="#4f5b6b" size={9.5}>TIME</CLabel>

            {/* Stage headings */}
            <CLabel x={100} y={44} fill="#5b687a" size={8}>DEV</CLabel>
            <CLabel x={159} y={44} fill="#145a99" size={8}>INTRO</CLabel>
            <CLabel x={230} y={44} fill="#1a7d69" size={8}>GROWTH</CLabel>
            <CLabel x={310} y={44} fill="#9c5c06" size={8}>MATURITY</CLabel>
            <CLabel x={390} y={44} fill="#b5375d" size={8}>DECLINE</CLabel>

            {/* Sales curve */}
            <path
              d="M 74 204 L 126 204 C 154 202, 174 184, 196 150 C 224 106, 250 72, 294 68 C 330 65, 354 88, 376 130 C 394 162, 408 182, 424 190"
              fill="none"
              stroke="#2282d4"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Extension strategy dashed curve */}
            <path
              d="M 326 74 C 350 66, 372 56, 396 58 C 410 59, 418 66, 426 76"
              fill="none"
              stroke="#7d3ec4"
              strokeWidth="2.8"
              strokeDasharray="6 4"
              strokeLinecap="round"
              markerEnd={`url(#${uid}-purple)`}
            />
            <circle cx="326" cy="74" r="5" fill="#7d3ec4" stroke="#ffffff" strokeWidth="1.8" />
            <CLabel x={378} y={50} fill="#5c289c" size={8.4}>EXTENSION</CLabel>
            <CLabel x={392} y={178} fill="#b5375d" size={8.2}>NO ACTION</CLabel>

            {/* Right summary panel */}
            <rect x="448" y="26" width="178" height="194" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <PillHeader cx={537} cy={48} width={154} text="EXTENSION TACTICS" bg="#f3eafd" stroke="#c59ef0" color="#5c289c" />

            <rect x="460" y="70" width="154" height="36" rx="10" fill="#effcf8" stroke="#7bdcc1" strokeWidth="1.4" />
            <CLabel x={537} y={85} fill="#1a7d69" size={8.8}>PRODUCT REFRESH</CLabel>
            <CLabel x={537} y={98} fill="#5b687a" size={8} weight={700}>New flavours / features</CLabel>

            <rect x="460" y="114" width="154" height="36" rx="10" fill="#edf7ff" stroke="#7bc0f7" strokeWidth="1.4" />
            <CLabel x={537} y={129} fill="#145a99" size={8.8}>NEW MARKETS</CLabel>
            <CLabel x={537} y={142} fill="#5b687a" size={8} weight={700}>Export or new segment</CLabel>

            <rect x="460" y="158" width="154" height="48" rx="10" fill="#fff3d9" stroke="#f2ba5a" strokeWidth="1.4" />
            <CLabel x={537} y={174} fill="#9c5c06" size={8.8}>PROMO &amp; PRICE</CLabel>
            <CLabel x={537} y={187} fill="#5b687a" size={8} weight={700}>Rebrand packaging &amp;</CLabel>
            <CLabel x={537} y={198} fill="#5b687a" size={8} weight={700}>competitive discounts</CLabel>
          </svg>
        );

      /* =====================================================================
       * 28. THE BUSINESS / ECONOMIC CYCLE (Boom, Recession, Slump, Recovery)
       * ===================================================================*/
      case 'business-cycle':
        return (
          <svg
            viewBox="0 0 640 246"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Business cycle showing Real GDP fluctuating around long-run trend growth through Boom, Recession, Slump, and Recovery"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ slate: '#556478', teal: '#229680' }} />

            {/* Axes */}
            <line x1="72" y1="206" x2="72" y2="24" stroke="#556478" strokeWidth="2.3" markerEnd={`url(#${uid}-slate)`} />
            <line x1="72" y1="206" x2="432" y2="206" stroke="#556478" strokeWidth="2.3" markerEnd={`url(#${uid}-slate)`} />
            <CLabel x={64} y={28} anchor="end" fill="#4f5b6b" size={9.5}>REAL</CLabel>
            <CLabel x={64} y={40} anchor="end" fill="#4f5b6b" size={9.5}>GDP</CLabel>
            <CLabel x={428} y={224} anchor="end" fill="#4f5b6b" size={9.5}>TIME (YEARS)</CLabel>

            {/* Long-run Trend Growth line */}
            <line x1="80" y1="168" x2="418" y2="74" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="7 4" />
            <CLabel x={368} y={76} fill="#64748b" size={8.2}>TREND GDP</CLabel>

            {/* Actual Real GDP wave */}
            <path
              d="M 80 180 C 110 156, 134 90, 168 88 C 202 86, 224 166, 264 168 C 304 170, 326 68, 366 54 C 388 47, 404 62, 418 82"
              fill="none"
              stroke="#229680"
              strokeWidth="3.4"
              strokeLinecap="round"
            />

            {/* Phase callout dots */}
            <circle cx="168" cy="88" r="5.5" fill="#d98916" stroke="#ffffff" strokeWidth="1.8" />
            <CLabel x={168} y={74} fill="#9c5c06" size={9.2}>BOOM</CLabel>

            <circle cx="216" cy="134" r="5" fill="#d95378" stroke="#ffffff" strokeWidth="1.8" />
            <CLabel x={208} y={120} anchor="end" fill="#b5375d" size={8.6}>RECESSION</CLabel>

            <circle cx="264" cy="168" r="5.5" fill="#7d3ec4" stroke="#ffffff" strokeWidth="1.8" />
            <CLabel x={264} y={188} fill="#5c289c" size={9.2}>SLUMP / TROUGH</CLabel>

            <circle cx="318" cy="112" r="5" fill="#2282d4" stroke="#ffffff" strokeWidth="1.8" />
            <CLabel x={328} y={126} anchor="start" fill="#145a99" size={8.8}>RECOVERY</CLabel>

            <circle cx="366" cy="54" r="5.5" fill="#d98916" stroke="#ffffff" strokeWidth="1.8" />
            <CLabel x={366} y={40} fill="#9c5c06" size={9.2}>PEAK</CLabel>

            {/* Right summary panel */}
            <rect x="446" y="26" width="180" height="194" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <PillHeader cx={536} cy={48} width={154} text="PHASE IMPACTS" bg="#d9f7ee" stroke="#229680" color="#1a7d69" />

            <rect x="458" y="68" width="156" height="42" rx="10" fill="#fff3d9" stroke="#f2ba5a" strokeWidth="1.4" />
            <CLabel x={536} y={84} fill="#9c5c06" size={8.8}>BOOM / PEAK</CLabel>
            <CLabel x={536} y={98} fill="#5b687a" size={8} weight={700}>High sales · Inflation risk</CLabel>

            <rect x="458" y="118" width="156" height="44" rx="10" fill="#fdebf0" stroke="#f0a8bc" strokeWidth="1.4" />
            <CLabel x={536} y={134} fill="#b5375d" size={8.8}>RECESSION (2 QTRS ↓)</CLabel>
            <CLabel x={536} y={148} fill="#5b687a" size={8} weight={700}>Falling GDP · Job losses</CLabel>

            <rect x="458" y="170" width="156" height="38" rx="10" fill="#edf7ff" stroke="#7bc0f7" strokeWidth="1.4" />
            <CLabel x={536} y={185} fill="#145a99" size={8.8}>RECOVERY</CLabel>
            <CLabel x={536} y={198} fill="#5b687a" size={8} weight={700}>Rising confidence &amp; hiring</CLabel>
          </svg>
        );

      /* =====================================================================
       * 29. PRICE ELASTICITY OF DEMAND (Elastic vs Inelastic + Revenue Test)
       * ===================================================================*/
      case 'elasticity-curves':
        return (
          <svg
            viewBox="0 0 660 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Comparison of Price Elastic demand (flat curve, price rise cuts revenue) and Price Inelastic demand (steep curve, price rise boosts revenue)"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ slate: '#556478', coral: '#d95378', teal: '#229680' }} />

            {/* LEFT PANEL: PRICE ELASTIC */}
            <rect x="14" y="14" width="306" height="220" rx="14" fill="#fff9fa" stroke="#f0a8bc" strokeWidth="1.8" />
            <PillHeader cx={167} cy={34} width={224} text="PRICE ELASTIC (|PED| > 1)" bg="#fdebf0" stroke="#d95378" color="#b5375d" />

            <line x1="62" y1="184" x2="62" y2="56" stroke="#556478" strokeWidth="2" markerEnd={`url(#${uid}-slate)`} />
            <line x1="62" y1="184" x2="294" y2="184" stroke="#556478" strokeWidth="2" markerEnd={`url(#${uid}-slate)`} />
            <CLabel x={54} y={64} anchor="end" fill="#4f5b6b" size={9}>P</CLabel>
            <CLabel x={294} y={198} anchor="end" fill="#4f5b6b" size={9}>Q</CLabel>

            {/* Revenue lost / gained rectangles */}
            <rect x="62" y="102" width="70" height="26" fill="#d9f7ee" opacity="0.85" />
            <rect x="132" y="128" width="126" height="56" fill="#fdebf0" opacity="0.9" />

            {/* Flat Elastic Demand curve */}
            <line x1="86" y1="90" x2="286" y2="146" stroke="#d95378" strokeWidth="3.2" strokeLinecap="round" />
            <CLabel x={292} y={152} anchor="start" fill="#b5375d" size={9.5}>D</CLabel>

            {/* P1 -> P2 dashed lines */}
            <line x1="62" y1="128" x2="258" y2="128" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 3" />
            <line x1="258" y1="128" x2="258" y2="184" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 3" />
            <line x1="62" y1="102" x2="132" y2="102" stroke="#d95378" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="132" y1="102" x2="132" y2="184" stroke="#d95378" strokeWidth="1.5" strokeDasharray="4 3" />

            <CLabel x={52} y={132} anchor="end" fill="#4f5b6b" size={8.5}>P₁</CLabel>
            <CLabel x={52} y={106} anchor="end" fill="#b5375d" size={8.5}>P₂</CLabel>
            <CLabel x={258} y={198} fill="#4f5b6b" size={8.5}>Q₁</CLabel>
            <CLabel x={132} y={198} fill="#b5375d" size={8.5}>Q₂</CLabel>
            <CLabel x={194} y={160} fill="#b5375d" size={8.2}>BIG REV LOSS</CLabel>
            <CLabel x={167} y={220} fill="#b5375d" size={8.8}>P ↑ → BIG Q ↓ → TOTAL REVENUE FALLS</CLabel>

            {/* RIGHT PANEL: PRICE INELASTIC */}
            <rect x="340" y="14" width="306" height="220" rx="14" fill="#f4fdf9" stroke="#7bdcc1" strokeWidth="1.8" />
            <PillHeader cx={493} cy={34} width={236} text="PRICE INELASTIC (|PED| < 1)" bg="#d9f7ee" stroke="#229680" color="#1a7d69" />

            <line x1="388" y1="184" x2="388" y2="56" stroke="#556478" strokeWidth="2" markerEnd={`url(#${uid}-slate)`} />
            <line x1="388" y1="184" x2="620" y2="184" stroke="#556478" strokeWidth="2" markerEnd={`url(#${uid}-slate)`} />
            <CLabel x={380} y={64} anchor="end" fill="#4f5b6b" size={9}>P</CLabel>
            <CLabel x={620} y={198} anchor="end" fill="#4f5b6b" size={9}>Q</CLabel>

            {/* Revenue gained / lost rectangles */}
            <rect x="388" y="80" width="110" height="58" fill="#d9f7ee" opacity="0.92" />
            <rect x="498" y="138" width="24" height="46" fill="#fdebf0" opacity="0.85" />

            {/* Steep Inelastic Demand curve */}
            <line x1="484" y1="58" x2="540" y2="176" stroke="#229680" strokeWidth="3.2" strokeLinecap="round" />
            <CLabel x={548} y={176} anchor="start" fill="#1a7d69" size={9.5}>D</CLabel>

            {/* P1 -> P2 dashed lines */}
            <line x1="388" y1="138" x2="522" y2="138" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 3" />
            <line x1="522" y1="138" x2="522" y2="184" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 3" />
            <line x1="388" y1="80" x2="498" y2="80" stroke="#229680" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="498" y1="80" x2="498" y2="184" stroke="#229680" strokeWidth="1.5" strokeDasharray="4 3" />

            <CLabel x={378} y={142} anchor="end" fill="#4f5b6b" size={8.5}>P₁</CLabel>
            <CLabel x={378} y={84} anchor="end" fill="#1a7d69" size={8.5}>P₂</CLabel>
            <CLabel x={526} y={198} fill="#4f5b6b" size={8.5}>Q₁</CLabel>
            <CLabel x={494} y={198} fill="#1a7d69" size={8.5}>Q₂</CLabel>
            <CLabel x={444} y={114} fill="#1a7d69" size={8.2}>BIG REV GAIN</CLabel>
            <CLabel x={493} y={220} fill="#1a7d69" size={8.8}>P ↑ → SMALL Q ↓ → TOTAL REVENUE RISES</CLabel>
          </svg>
        );

      /* =====================================================================
       * 30. A-LEVEL KEYNESIAN AD/AS MODEL (Spare Capacity -> Full Employment)
       * ===================================================================*/
      case 'ad-as-macro':
        return (
          <svg
            viewBox="0 0 640 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Keynesian Aggregate Demand and Long-Run Aggregate Supply diagram showing spare capacity, bottleneck, and full-employment output Yfe"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ slate: '#556478', blue: '#2282d4', teal: '#229680' }} />

            {/* Axes */}
            <line x1="80" y1="206" x2="80" y2="24" stroke="#556478" strokeWidth="2.3" markerEnd={`url(#${uid}-slate)`} />
            <line x1="80" y1="206" x2="432" y2="206" stroke="#556478" strokeWidth="2.3" markerEnd={`url(#${uid}-slate)`} />
            <CLabel x={72} y={26} anchor="end" fill="#4f5b6b" size={9.2}>PRICE</CLabel>
            <CLabel x={72} y={38} anchor="end" fill="#4f5b6b" size={9.2}>LEVEL</CLabel>
            <CLabel x={428} y={226} anchor="end" fill="#4f5b6b" size={9.2}>REAL GDP (Y)</CLabel>

            {/* Full employment vertical dashed marker */}
            <line x1="364" y1="36" x2="364" y2="206" stroke="#c59ef0" strokeWidth="1.6" strokeDasharray="4 3" />
            <CLabel x={364} y={220} fill="#5c289c" size={9}>Yfe</CLabel>

            {/* Keynesian LRAS Curve */}
            <path
              d="M 96 168 L 236 168 C 314 168, 364 148, 364 42"
              fill="none"
              stroke="#7d3ec4"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <CLabel x={388} y={48} fill="#5c289c" size={9.5}>LRAS</CLabel>

            {/* AD1 (Spare capacity) */}
            <line x1="108" y1="104" x2="206" y2="194" stroke="#229680" strokeWidth="2.6" strokeLinecap="round" />
            <CLabel x={212} y={196} fill="#1a7d69" size={8.8}>AD₁</CLabel>

            {/* AD2 (Near bottleneck) */}
            <line x1="184" y1="74" x2="316" y2="190" stroke="#2282d4" strokeWidth="2.8" strokeLinecap="round" />
            <CLabel x={320} y={194} fill="#145a99" size={8.8}>AD₂</CLabel>

            {/* AD3 (Inflationary / Full capacity) */}
            <line x1="258" y1="38" x2="404" y2="144" stroke="#d95378" strokeWidth="2.8" strokeLinecap="round" />
            <CLabel x={410} y={150} fill="#b5375d" size={8.8}>AD₃</CLabel>

            {/* Equilibrium dots */}
            <circle cx="178" cy="168" r="4.8" fill="#229680" stroke="#ffffff" strokeWidth="1.6" />
            <circle cx="290" cy="166" r="4.8" fill="#2282d4" stroke="#ffffff" strokeWidth="1.6" />
            <circle cx="364" cy="115" r="5.2" fill="#d95378" stroke="#ffffff" strokeWidth="1.6" />

            {/* Shift arrow AD1 -> AD2 */}
            <line x1="164" y1="126" x2="218" y2="126" stroke="#2282d4" strokeWidth="2.1" markerEnd={`url(#${uid}-blue)`} />

            {/* Price level labels */}
            <line x1="80" y1="168" x2="178" y2="168" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
            <line x1="80" y1="115" x2="364" y2="115" stroke="#d95378" strokeWidth="1.3" strokeDasharray="4 3" />
            <CLabel x={70} y={172} anchor="end" fill="#1a7d69" size={8.5}>P₁</CLabel>
            <CLabel x={70} y={119} anchor="end" fill="#b5375d" size={8.5}>P₃</CLabel>

            {/* Right summary panel */}
            <rect x="446" y="26" width="180" height="194" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <PillHeader cx={536} cy={48} width={156} text="KEYNESIAN ZONES" bg="#f3eafd" stroke="#c59ef0" color="#5c289c" />

            <rect x="458" y="68" width="156" height="40" rx="10" fill="#effcf8" stroke="#7bdcc1" strokeWidth="1.4" />
            <CLabel x={536} y={83} fill="#1a7d69" size={8.6}>SPARE CAPACITY</CLabel>
            <CLabel x={536} y={96} fill="#5b687a" size={7.8} weight={700}>AD₁→AD₂: Growth, no CPI ↑</CLabel>

            <rect x="458" y="116" width="156" height="42" rx="10" fill="#fdebf0" stroke="#f0a8bc" strokeWidth="1.4" />
            <CLabel x={536} y={132} fill="#b5375d" size={8.6}>FULL CAPACITY (Yfe)</CLabel>
            <CLabel x={536} y={146} fill="#5b687a" size={7.8} weight={700}>AD₃: Pure demand-pull CPI ↑</CLabel>

            <rect x="458" y="166" width="156" height="42" rx="10" fill="#edf7ff" stroke="#7bc0f7" strokeWidth="1.4" />
            <CLabel x={536} y={182} fill="#145a99" size={8.6}>SUPPLY-SIDE SHIFT</CLabel>
            <CLabel x={536} y={196} fill="#5b687a" size={7.8} weight={700}>LRAS → right raises Yfe</CLabel>
          </svg>
        );

      /* =====================================================================
       * 31. A-LEVEL MONOPOLY DIAGRAM (AR, MR, MC, AC, Supernormal Profit, DWL)
       * ===================================================================*/
      case 'monopoly-market-structure':
        return (
          <svg
            viewBox="0 0 640 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Profit-maximising monopoly diagram showing AR, MR, MC, AC curves, supernormal profit box, and deadweight welfare loss triangle"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ slate: '#556478' }} />

            {/* Axes */}
            <line x1="78" y1="206" x2="78" y2="24" stroke="#556478" strokeWidth="2.3" markerEnd={`url(#${uid}-slate)`} />
            <line x1="78" y1="206" x2="430" y2="206" stroke="#556478" strokeWidth="2.3" markerEnd={`url(#${uid}-slate)`} />
            <CLabel x={70} y={26} anchor="end" fill="#4f5b6b" size={9}>COST /</CLabel>
            <CLabel x={70} y={38} anchor="end" fill="#4f5b6b" size={9}>REV (£)</CLabel>
            <CLabel x={426} y={224} anchor="end" fill="#4f5b6b" size={9}>OUTPUT (Q)</CLabel>

            {/* Supernormal Profit Box (Pm to C1, 0 to Qm) */}
            <rect x="78" y="88" width="134" height="44" fill="#d9f7ee" opacity="0.88" />
            <CLabel x={145} y={114} fill="#1a7d69" size={8.5}>SUPERNORMAL PROFIT</CLabel>

            {/* Deadweight Welfare Loss Triangle */}
            <polygon points="212,88 212,158 294,126" fill="#fdebf0" opacity="0.9" />
            <CLabel x={242} y={128} fill="#b5375d" size={8.2}>DWL</CLabel>

            {/* AR (Demand) and MR curves */}
            <line x1="94" y1="42" x2="404" y2="176" stroke="#2282d4" strokeWidth="3" strokeLinecap="round" />
            <CLabel x={406} y={184} fill="#145a99" size={9}>AR = D</CLabel>
            <line x1="94" y1="42" x2="256" y2="196" stroke="#7d3ec4" strokeWidth="2.6" strokeLinecap="round" />
            <CLabel x={264} y={198} fill="#5c289c" size={9}>MR</CLabel>

            {/* MC Curve (J-shaped) */}
            <path d="M 118 176 Q 178 174, 212 158 Q 272 134, 344 52" fill="none" stroke="#d95378" strokeWidth="3" strokeLinecap="round" />
            <CLabel x={356} y={54} fill="#b5375d" size={9.5}>MC</CLabel>

            {/* AC Curve (U-shaped, below AR at Qm) */}
            <path d="M 112 110 Q 198 148, 256 130 Q 326 112, 376 80" fill="none" stroke="#d98916" strokeWidth="2.6" strokeLinecap="round" />
            <CLabel x={386} y={84} fill="#9c5c06" size={9.2}>AC</CLabel>

            {/* Dashed guides for Qm, Pm, C1 */}
            <line x1="212" y1="88" x2="212" y2="206" stroke="#7d3ec4" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="78" y1="88" x2="212" y2="88" stroke="#2282d4" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="78" y1="132" x2="212" y2="132" stroke="#d98916" strokeWidth="1.5" strokeDasharray="4 3" />

            <circle cx="212" cy="158" r="4.8" fill="#7d3ec4" stroke="#ffffff" strokeWidth="1.6" />
            <circle cx="212" cy="88" r="5" fill="#2282d4" stroke="#ffffff" strokeWidth="1.6" />
            <circle cx="294" cy="126" r="4.5" fill="#229680" stroke="#ffffff" strokeWidth="1.6" />

            <CLabel x={68} y={92} anchor="end" fill="#145a99" size={8.8}>Pm</CLabel>
            <CLabel x={68} y={136} anchor="end" fill="#9c5c06" size={8.8}>C₁</CLabel>
            <CLabel x={212} y={220} fill="#5c289c" size={8.8}>Qm</CLabel>
            <CLabel x={294} y={220} fill="#1a7d69" size={8.4}>Qalloc</CLabel>

            {/* Right summary panel */}
            <rect x="444" y="26" width="182" height="194" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <PillHeader cx={535} cy={48} width={156} text="MONOPOLY RULES" bg="#f3eafd" stroke="#c59ef0" color="#5c289c" />

            <rect x="456" y="70" width="158" height="38" rx="10" fill="#effcf8" stroke="#7bdcc1" strokeWidth="1.4" />
            <CLabel x={535} y={85} fill="#1a7d69" size={8.8}>PROFIT MAX: MC = MR</CLabel>
            <CLabel x={535} y={98} fill="#5b687a" size={7.8} weight={700}>Sets Qm then reads Pm off AR</CLabel>

            <rect x="456" y="116" width="158" height="40" rx="10" fill="#fdebf0" stroke="#f0a8bc" strokeWidth="1.4" />
            <CLabel x={535} y={132} fill="#b5375d" size={8.8}>INEFFICIENCY (P &gt; MC)</CLabel>
            <CLabel x={535} y={145} fill="#5b687a" size={7.8} weight={700}>Under-produces → DWL triangle</CLabel>

            <rect x="456" y="164" width="158" height="42" rx="10" fill="#fff3d9" stroke="#f2ba5a" strokeWidth="1.4" />
            <CLabel x={535} y={180} fill="#9c5c06" size={8.8}>DYNAMIC EFFICIENCY</CLabel>
            <CLabel x={535} y={193} fill="#5b687a" size={7.8} weight={700}>Profits can fund R&amp;D + EoS</CLabel>
          </svg>
        );

      /* =====================================================================
       * 32. NEGATIVE EXTERNALITY OF PRODUCTION (MSC > MPC & Welfare Loss)
       * ===================================================================*/
      case 'externality-market-failure':
        return (
          <svg
            viewBox="0 0 640 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Negative externality of production diagram showing MSC above MPC, overproduction at Qm vs Qopt, and deadweight welfare loss triangle"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ slate: '#556478', coral: '#d95378', teal: '#229680' }} />

            {/* Axes */}
            <line x1="78" y1="206" x2="78" y2="24" stroke="#556478" strokeWidth="2.3" markerEnd={`url(#${uid}-slate)`} />
            <line x1="78" y1="206" x2="430" y2="206" stroke="#556478" strokeWidth="2.3" markerEnd={`url(#${uid}-slate)`} />
            <CLabel x={70} y={26} anchor="end" fill="#4f5b6b" size={9}>PRICE /</CLabel>
            <CLabel x={70} y={38} anchor="end" fill="#4f5b6b" size={9}>COST</CLabel>
            <CLabel x={426} y={224} anchor="end" fill="#4f5b6b" size={9}>QUANTITY (Q)</CLabel>

            {/* Welfare loss triangle (points toward social optimum Qopt) */}
            <polygon points="222,110 286,78 286,144" fill="#fdebf0" opacity="0.92" />
            <CLabel x={264} y={114} fill="#b5375d" size={8.2}>W. LOSS</CLabel>

            {/* Demand (MPB = MSB) */}
            <line x1="112" y1="54" x2="386" y2="196" stroke="#2282d4" strokeWidth="3" strokeLinecap="round" />
            <CLabel x={384} y={182} anchor="end" fill="#145a99" size={8.8}>MPB = MSB</CLabel>

            {/* MPC (Free-market Supply) */}
            <line x1="118" y1="194" x2="368" y2="90" stroke="#229680" strokeWidth="3" strokeLinecap="round" />
            <CLabel x={378} y={92} anchor="start" fill="#1a7d69" size={9}>MPC (S)</CLabel>

            {/* MSC (Social Cost = MPC + External Cost) */}
            <line x1="118" y1="146" x2="352" y2="48" stroke="#d95378" strokeWidth="3.2" strokeLinecap="round" />
            <CLabel x={360} y={50} anchor="start" fill="#b5375d" size={9.5}>MSC</CLabel>

            {/* External Cost vertical arrow */}
            <line x1="176" y1="168" x2="176" y2="128" stroke="#d95378" strokeWidth="2.2" markerEnd={`url(#${uid}-coral)`} />
            <CLabel x={166} y={150} anchor="end" fill="#b5375d" size={7.8}>EXT. COST</CLabel>

            {/* Equilibrium dashed guides */}
            <line x1="222" y1="110" x2="222" y2="206" stroke="#d95378" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="78" y1="110" x2="222" y2="110" stroke="#d95378" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="286" y1="144" x2="286" y2="206" stroke="#229680" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="78" y1="144" x2="286" y2="144" stroke="#229680" strokeWidth="1.5" strokeDasharray="4 3" />

            <circle cx="222" cy="110" r="5" fill="#d95378" stroke="#ffffff" strokeWidth="1.8" />
            <circle cx="286" cy="144" r="5" fill="#229680" stroke="#ffffff" strokeWidth="1.8" />

            <CLabel x={68} y={114} anchor="end" fill="#b5375d" size={8.6}>Popt</CLabel>
            <CLabel x={68} y={148} anchor="end" fill="#1a7d69" size={8.6}>Pm</CLabel>
            <CLabel x={222} y={220} fill="#b5375d" size={8.8}>Qopt</CLabel>
            <CLabel x={286} y={220} fill="#1a7d69" size={8.8}>Qm</CLabel>

            {/* Right summary panel */}
            <rect x="444" y="26" width="182" height="194" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <PillHeader cx={535} cy={48} width={156} text="MARKET FAILURE" bg="#fdebf0" stroke="#d95378" color="#b5375d" />

            <rect x="456" y="70" width="158" height="38" rx="10" fill="#fdebf0" stroke="#f0a8bc" strokeWidth="1.4" />
            <CLabel x={535} y={85} fill="#b5375d" size={8.6}>OVERPRODUCTION</CLabel>
            <CLabel x={535} y={98} fill="#5b687a" size={7.8} weight={700}>Qm &gt; Qopt (MSC &gt; MSB)</CLabel>

            <rect x="456" y="116" width="158" height="40" rx="10" fill="#effcf8" stroke="#7bdcc1" strokeWidth="1.4" />
            <CLabel x={535} y={132} fill="#1a7d69" size={8.6}>INTERNALISE COST</CLabel>
            <CLabel x={535} y={145} fill="#5b687a" size={7.8} weight={700}>Tax = MEC shifts MPC → MSC</CLabel>

            <rect x="456" y="164" width="158" height="42" rx="10" fill="#fff3d9" stroke="#f2ba5a" strokeWidth="1.4" />
            <CLabel x={535} y={180} fill="#9c5c06" size={8.6}>OTHER REMEDIES</CLabel>
            <CLabel x={535} y={193} fill="#5b687a" size={7.8} weight={700}>Pollution permits · Regulation</CLabel>
          </svg>
        );

      /* =====================================================================
       * 33. TCP/IP 4-LAYER STACK & PACKET SWITCHING (IGCSE 0478 & A-Level 9618)
       * ===================================================================*/
      case 'tcpip-packet-switching':
        return (
          <svg
            viewBox="0 0 640 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="TCP/IP 4-layer protocol stack alongside packet structure (header, payload, trailer) and dynamic packet-switched router paths"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ blue: '#1d7ac7', teal: '#229680', purple: '#7d3ec4', amber: '#d68816', slate: '#556478' }} />

            {/* LEFT PANEL: TCP/IP 4-LAYER STACK */}
            <rect x="14" y="16" width="222" height="218" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <PillHeader cx={125} cy={38} width={186} text="TCP/IP 4-LAYER STACK" bg="#e4f3ff" stroke="#7bc0f7" color="#145a99" />

            {[
              { y: 60, bg: '#f3eafd', st: '#b988eb', col: '#5c289c', title: '4. APPLICATION', sub: 'HTTP · HTTPS · DNS · SMTP · FTP' },
              { y: 102, bg: '#e4f3ff', st: '#7bc0f7', col: '#145a99', title: '3. TRANSPORT', sub: 'TCP (ports, seq #, ACK) · UDP' },
              { y: 144, bg: '#e6faf3', st: '#6ed4b4', col: '#1a7d69', title: '2. INTERNET (NETWORK)', sub: 'IP addressing · Router forwarding' },
              { y: 186, bg: '#fff3d9', st: '#f2ba5a', col: '#9c5c06', title: '1. LINK (NETWORK ACCESS)', sub: 'MAC addresses · Ethernet / Wi-Fi' },
            ].map((l) => (
              <g key={l.title}>
                <rect x="28" y={l.y} width="194" height="35" rx="9" fill={l.bg} stroke={l.st} strokeWidth="1.6" />
                <CLabel x={125} y={l.y + 14} fill={l.col} size={8.8}>{l.title}</CLabel>
                <CLabel x={125} y={l.y + 27} fill="#525e70" size={7.6} weight={700}>{l.sub}</CLabel>
              </g>
            ))}

            {/* TOP RIGHT: PACKET STRUCTURE (HEADER | PAYLOAD | TRAILER) */}
            <rect x="250" y="16" width="376" height="90" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <PillHeader cx={438} cy={36} width={214} text="DATA PACKET ANATOMY" bg="#f3eafd" stroke="#c59ef0" color="#5c289c" />

            <rect x="264" y="54" width="128" height="40" rx="8" fill="#e4f3ff" stroke="#2282d4" strokeWidth="1.8" />
            <CLabel x={328} y={69} fill="#145a99" size={8.8}>HEADER</CLabel>
            <CLabel x={328} y={83} fill="#525e70" size={7.3} weight={700}>Src/Dest IP · Seq # · Size</CLabel>

            <rect x="398" y="54" width="128" height="40" rx="8" fill="#e6faf3" stroke="#229680" strokeWidth="1.8" />
            <CLabel x={462} y={69} fill="#1a7d69" size={8.8}>PAYLOAD</CLabel>
            <CLabel x={462} y={83} fill="#525e70" size={7.3} weight={700}>Actual chunk (~64 KiB)</CLabel>

            <rect x="532" y="54" width="80" height="40" rx="8" fill="#fff3d9" stroke="#d68816" strokeWidth="1.8" />
            <CLabel x={572} y={69} fill="#9c5c06" size={8.8}>TRAILER</CLabel>
            <CLabel x={572} y={83} fill="#525e70" size={7.3} weight={700}>EOF · CRC</CLabel>

            {/* BOTTOM RIGHT: PACKET SWITCHING DYNAMIC ROUTING */}
            <rect x="250" y="116" width="376" height="118" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <CLabel x={438} y={133} fill="#1a7d69" size={8.8}>PACKET SWITCHING (INDEPENDENT ROUTER HOPS)</CLabel>

            {/* Sender & Receiver Nodes */}
            <rect x="262" y="162" width="54" height="36" rx="8" fill="#e4f3ff" stroke="#2282d4" strokeWidth="1.8" />
            <CLabel x={289} y={178} fill="#145a99" size={8.2}>HOST A</CLabel>
            <CLabel x={289} y={190} fill="#525e70" size={7} weight={700}>P1 P2 P3</CLabel>

            <rect x="556" y="162" width="58" height="36" rx="8" fill="#e6faf3" stroke="#229680" strokeWidth="1.8" />
            <CLabel x={585} y={178} fill="#1a7d69" size={8.2}>HOST B</CLabel>
            <CLabel x={585} y={190} fill="#525e70" size={7} weight={700}>Reorder</CLabel>

            {/* Routers */}
            {[
              { cx: 382, cy: 155, label: 'R1' },
              { cx: 484, cy: 155, label: 'R2' },
              { cx: 382, cy: 200, label: 'R3' },
              { cx: 484, cy: 200, label: 'R4' },
            ].map((r) => (
              <g key={r.label}>
                <circle cx={r.cx} cy={r.cy} r="14.5" fill="#fff3d9" stroke="#d68816" strokeWidth="1.9" />
                <CLabel x={r.cx} y={r.cy + 3.5} fill="#9c5c06" size={8.6}>{r.label}</CLabel>
              </g>
            ))}

            {/* Dynamic routes */}
            <path d="M 317 173 L 365 158" stroke="#1d7ac7" strokeWidth="2" markerEnd={`url(#${uid}-blue)`} />
            <path d="M 398 155 L 467 155" stroke="#1d7ac7" strokeWidth="2" markerEnd={`url(#${uid}-blue)`} />
            <path d="M 499 160 L 553 173" stroke="#1d7ac7" strokeWidth="2" markerEnd={`url(#${uid}-blue)`} />

            <path d="M 317 187 L 365 198" stroke="#7d3ec4" strokeWidth="2" strokeDasharray="4 2.5" markerEnd={`url(#${uid}-purple)`} />
            <path d="M 398 200 L 467 200" stroke="#7d3ec4" strokeWidth="2" strokeDasharray="4 2.5" markerEnd={`url(#${uid}-purple)`} />
            <path d="M 499 196 L 553 185" stroke="#7d3ec4" strokeWidth="2" strokeDasharray="4 2.5" markerEnd={`url(#${uid}-purple)`} />
            <path d="M 393 166 L 472 190" stroke="#229680" strokeWidth="1.7" strokeDasharray="3 2.5" markerEnd={`url(#${uid}-teal)`} />

            <CLabel x={433} y={146} fill="#145a99" size={7.4} weight={700}>P1 (fast path)</CLabel>
            <CLabel x={433} y={226} fill="#5c289c" size={7.4} weight={700}>P2 (rerouted around congestion)</CLabel>
          </svg>
        );

      /* =====================================================================
       * 34. BINARY SEARCH & SORTING TRACE (IGCSE 0478 & A-Level 9618)
       * ===================================================================*/
      case 'sorting-searching-trace':
        return (
          <svg
            viewBox="0 0 640 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Binary search O(log n) midpoint halving trace alongside Insertion Sort and Merge Sort divide-and-conquer comparison"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ blue: '#1d7ac7', teal: '#229680', purple: '#7d3ec4', coral: '#d95378', amber: '#d68816' }} />

            {/* LEFT PANEL: BINARY SEARCH TRACE (TARGET = 31) */}
            <rect x="14" y="14" width="322" height="220" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <PillHeader cx={175} cy={36} width={250} text="BINARY SEARCH · TARGET = 31" bg="#e4f3ff" stroke="#7bc0f7" color="#145a99" />

            {/* Step 1: Full sorted array (7 items) */}
            <CLabel x={28} y={66} anchor="start" fill="#525e70" size={7.8} weight={700}>PASS 1 (mid=3 → 24 &lt; 31: discard left half)</CLabel>
            {[4, 11, 18, 24, 31, 42, 55].map((val, idx) => (
              <g key={`p1-${val}`}>
                <rect
                  x={28 + idx * 42}
                  y="73"
                  width="36"
                  height="26"
                  rx="6"
                  fill={idx === 3 ? '#fff3d9' : idx < 3 ? '#f1f5f9' : '#e4f3ff'}
                  stroke={idx === 3 ? '#d68816' : idx < 3 ? '#cbd5e1' : '#7bc0f7'}
                  strokeWidth={idx === 3 ? '2' : '1.4'}
                />
                <CLabel x={46 + idx * 42} y={90} fill={idx < 3 ? '#94a3b8' : idx === 3 ? '#9c5c06' : '#145a99'} size={9.5}>
                  {val}
                </CLabel>
              </g>
            ))}

            {/* Step 2: Right half [31, 42, 55] */}
            <CLabel x={28} y={118} anchor="start" fill="#525e70" size={7.8} weight={700}>PASS 2 (mid=5 → 42 &gt; 31: discard right half)</CLabel>
            {[31, 42, 55].map((val, idx) => (
              <g key={`p2-${val}`}>
                <rect
                  x={196 + idx * 42}
                  y="125"
                  width="36"
                  height="26"
                  rx="6"
                  fill={idx === 1 ? '#fff3d9' : idx === 2 ? '#f1f5f9' : '#e6faf3'}
                  stroke={idx === 1 ? '#d68816' : idx === 2 ? '#cbd5e1' : '#229680'}
                  strokeWidth={idx === 1 ? '2' : '1.5'}
                />
                <CLabel x={214 + idx * 42} y={142} fill={idx === 2 ? '#94a3b8' : idx === 1 ? '#9c5c06' : '#1a7d69'} size={9.5}>
                  {val}
                </CLabel>
              </g>
            ))}

            {/* Step 3: Found! */}
            <CLabel x={28} y={170} anchor="start" fill="#1a7d69" size={8} weight={700}>PASS 3 (mid=4 → 31 == 31: FOUND in 3 checks!)</CLabel>
            <rect x="196" y="177" width="36" height="26" rx="6" fill="#d9f7ee" stroke="#1a7d69" strokeWidth="2.2" />
            <CLabel x={214} y={194} fill="#146353" size={10}>31</CLabel>
            <CLabel x={106} y={194} fill="#5c289c" size={8.4}>Requires sorted list · O(log n)</CLabel>
            <CLabel x={175} y={222} fill="#525e70" size={7.6} weight={700}>Linear Search: O(n) unsorted  |  Binary Search: halves list every step</CLabel>

            {/* RIGHT PANEL: SORTING COMPLEXITY & MERGE/INSERTION */}
            <rect x="348" y="14" width="278" height="220" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <PillHeader cx={487} cy={36} width={224} text="SORTING ALGORITHMS" bg="#f3eafd" stroke="#c59ef0" color="#5c289c" />

            {/* Bubble Sort */}
            <rect x="362" y="56" width="250" height="48" rx="10" fill="#fdebf0" stroke="#f0a8bc" strokeWidth="1.5" />
            <CLabel x={487} y={73} fill="#b5375d" size={9}>BUBBLE SORT · O(n²) worst · O(n) best</CLabel>
            <CLabel x={487} y={87} fill="#525e70" size={7.6} weight={700}>Adjacent pair swaps; stop early if swapped = FALSE</CLabel>
            <CLabel x={487} y={98} fill="#7a3248" size={7.3} weight={700}>In-place O(1) space · Slow on large datasets</CLabel>

            {/* Insertion Sort */}
            <rect x="362" y="112" width="250" height="48" rx="10" fill="#fff3d9" stroke="#f2ba5a" strokeWidth="1.5" />
            <CLabel x={487} y={129} fill="#9c5c06" size={9}>INSERTION SORT · O(n²) worst · O(n) best</CLabel>
            <CLabel x={487} y={143} fill="#525e70" size={7.6} weight={700}>Inserts next item into growing sorted left sublist</CLabel>
            <CLabel x={487} y={154} fill="#8a5206" size={7.3} weight={700}>Fast on small or nearly sorted arrays · In-place</CLabel>

            {/* Merge Sort */}
            <rect x="362" y="168" width="250" height="52" rx="10" fill="#e6faf3" stroke="#6ed4b4" strokeWidth="1.6" />
            <CLabel x={487} y={185} fill="#1a7d69" size={9}>MERGE SORT · O(n log n) always</CLabel>
            <CLabel x={487} y={199} fill="#525e70" size={7.6} weight={700}>Divide recursively into halves → merge sorted runs</CLabel>
            <CLabel x={487} y={211} fill="#146353" size={7.3} weight={700}>Predictable speed · Needs O(n) extra memory</CLabel>
          </svg>
        );

      /* =====================================================================
       * 35. ABSTRACT DATA TYPES: STACK, QUEUE, LINKED LIST & BST (A-Level 9618)
       * ===================================================================*/
      case 'adt-structures':
        return (
          <svg
            viewBox="0 0 640 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Abstract Data Types comparison: LIFO Stack, FIFO Queue, Linked List with head and node pointers, and Binary Search Tree"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ blue: '#1d7ac7', teal: '#229680', purple: '#7d3ec4', amber: '#d68816', coral: '#d95378' }} />

            {/* QUADRANT 1: STACK (LIFO) */}
            <rect x="12" y="12" width="144" height="224" rx="12" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.7" />
            <PillHeader cx={84} cy={32} width={118} text="STACK (LIFO)" bg="#e4f3ff" stroke="#7bc0f7" color="#145a99" />
            {/* Push / Pop arrows */}
            <path d="M 48 62 L 48 84" stroke="#229680" strokeWidth="2" markerEnd={`url(#${uid}-teal)`} />
            <CLabel x={48} y={57} fill="#1a7d69" size={7.4}>PUSH</CLabel>
            <path d="M 120 84 L 120 62" stroke="#d95378" strokeWidth="2" markerEnd={`url(#${uid}-coral)`} />
            <CLabel x={120} y={57} fill="#b5375d" size={7.4}>POP</CLabel>
            {/* Stack cells */}
            {[
              { y: 92, v: '42', top: true },
              { y: 124, v: '19', top: false },
              { y: 156, v: '07', top: false },
            ].map((s) => (
              <g key={s.v}>
                <rect x="34" y={s.y} width="76" height="26" rx="6" fill={s.top ? '#e4f3ff' : '#f1f5f9'} stroke={s.top ? '#2282d4' : '#94a3b8'} strokeWidth="1.7" />
                <CLabel x={72} y={s.y + 17} fill="#145a99" size={10}>{s.v}</CLabel>
              </g>
            ))}
            <CLabel x={132} y={108} fill="#145a99" size={7.5}>← Top</CLabel>
            <CLabel x={84} y={204} fill="#525e70" size={7.4} weight={700}>Call stack · Undo</CLabel>
            <CLabel x={84} y={218} fill="#525e70" size={7.4} weight={700}>O(1) push / pop</CLabel>

            {/* QUADRANT 2: CIRCULAR QUEUE (FIFO) */}
            <rect x="166" y="12" width="148" height="224" rx="12" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.7" />
            <PillHeader cx={240} cy={32} width={124} text="QUEUE (FIFO)" bg="#e6faf3" stroke="#6ed4b4" color="#1a7d69" />
            <CLabel x={240} y={62} fill="#1a7d69" size={7.8}>Front → Dequeue</CLabel>
            {['A', 'B', 'C'].map((v, i) => (
              <g key={v}>
                <rect x={180 + i * 41} y="82" width="35" height="36" rx="6" fill="#e6faf3" stroke="#229680" strokeWidth="1.7" />
                <CLabel x={197 + i * 41} y={104} fill="#146353" size={10.5}>{v}</CLabel>
              </g>
            ))}
            <path d="M 197 72 L 197 80" stroke="#d95378" strokeWidth="1.8" markerEnd={`url(#${uid}-coral)`} />
            <path d="M 279 138 L 279 122" stroke="#229680" strokeWidth="1.8" markerEnd={`url(#${uid}-teal)`} />
            <CLabel x={240} y={150} fill="#1a7d69" size={7.8}>Rear ← Enqueue</CLabel>
            <rect x="178" y="164" width="124" height="58" rx="8" fill="#effcf8" stroke="#9be3cc" strokeWidth="1.2" />
            <CLabel x={240} y={180} fill="#1a7d69" size={7.8}>CIRCULAR WRAP</CLabel>
            <CLabel x={240} y={194} fill="#525e70" size={7.2} weight={700}>(Rear + 1) MOD Max</CLabel>
            <CLabel x={240} y={208} fill="#525e70" size={7.2} weight={700}>Print spool · BFS</CLabel>

            {/* QUADRANT 3: LINKED LIST */}
            <rect x="324" y="12" width="150" height="224" rx="12" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.7" />
            <PillHeader cx={399} cy={32} width={126} text="LINKED LIST" bg="#fff3d9" stroke="#f2ba5a" color="#9c5c06" />
            <CLabel x={364} y={58} fill="#9c5c06" size={7.6}>StartPtr →</CLabel>
            {[
              { y: 66, data: '12', ptr: '•' },
              { y: 112, data: '25', ptr: '•' },
              { y: 158, data: '39', ptr: '∅' },
            ].map((n, i) => (
              <g key={n.data}>
                <rect x="346" y={n.y} width="54" height="30" rx="6" fill="#fff3d9" stroke="#d68816" strokeWidth="1.7" />
                <rect x="400" y={n.y} width="32" height="30" rx="6" fill="#fde6ba" stroke="#d68816" strokeWidth="1.7" />
                <CLabel x={373} y={n.y + 19} fill="#9c5c06" size={9.5}>{n.data}</CLabel>
                <CLabel x={416} y={n.y + 19} fill="#9c5c06" size={9.5}>{n.ptr}</CLabel>
                {i < 2 && (
                  <path d={`M 433 ${n.y + 15} C 454 ${n.y + 15}, 454 ${n.y + 48}, 435 ${n.y + 56}`} fill="none" stroke="#d68816" strokeWidth="1.7" markerEnd={`url(#${uid}-amber)`} />
                )}
              </g>
            ))}
            <CLabel x={399} y={206} fill="#525e70" size={7.3} weight={700}>Data | NextPointer</CLabel>
            <CLabel x={399} y={220} fill="#525e70" size={7.3} weight={700}>O(1) insert · FreeList</CLabel>

            {/* QUADRANT 4: BINARY SEARCH TREE (BST) */}
            <rect x="484" y="12" width="144" height="224" rx="12" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.7" />
            <PillHeader cx={556} cy={32} width={120} text="BINARY TREE" bg="#f3eafd" stroke="#c59ef0" color="#5c289c" />

            <line x1="556" y1="84" x2="522" y2="124" stroke="#7d3ec4" strokeWidth="1.9" />
            <line x1="556" y1="84" x2="590" y2="124" stroke="#7d3ec4" strokeWidth="1.9" />
            <line x1="522" y1="124" x2="504" y2="164" stroke="#7d3ec4" strokeWidth="1.7" />
            <line x1="522" y1="124" x2="540" y2="164" stroke="#7d3ec4" strokeWidth="1.7" />
            <line x1="590" y1="124" x2="606" y2="164" stroke="#7d3ec4" strokeWidth="1.7" />

            {[
              { cx: 556, cy: 80, v: '50' },
              { cx: 522, cy: 124, v: '28' },
              { cx: 590, cy: 124, v: '74' },
              { cx: 504, cy: 164, v: '15' },
              { cx: 540, cy: 164, v: '35' },
              { cx: 606, cy: 164, v: '91' },
            ].map((node) => (
              <g key={node.v}>
                <circle cx={node.cx} cy={node.cy} r="14" fill="#f3eafd" stroke="#7d3ec4" strokeWidth="1.9" />
                <CLabel x={node.cx} y={node.cy + 3.5} fill="#5c289c" size={8.8}>{node.v}</CLabel>
              </g>
            ))}
            <CLabel x={556} y={198} fill="#5c289c" size={7.4}>Left &lt; Root &lt; Right</CLabel>
            <CLabel x={556} y={213} fill="#525e70" size={7.1} weight={700}>In-order: sorted output</CLabel>
          </svg>
        );

      /* =====================================================================
       * 36. RELATIONAL DATABASE ERD & NORMALISATION TO 3NF (IGCSE & A-Level)
       * ===================================================================*/
      case 'database-normalisation-erd':
        return (
          <svg
            viewBox="0 0 640 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Relational database entity-relationship diagram showing 1-to-many Student, Enrolment, and Course tables normalised to Third Normal Form (3NF)"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ blue: '#1d7ac7', teal: '#229680', purple: '#7d3ec4' }} />

            {/* TOP BAR: 1NF -> 2NF -> 3NF PROGRESSION */}
            <rect x="16" y="12" width="184" height="44" rx="10" fill="#fdebf0" stroke="#f0a8bc" strokeWidth="1.6" />
            <CLabel x={108} y={28} fill="#b5375d" size={8.8}>1NF · ATOMIC FIELDS</CLabel>
            <CLabel x={108} y={43} fill="#525e70" size={7.3} weight={700}>No repeating groups · Primary Key</CLabel>

            <path d="M 204 34 L 224 34" stroke="#7d3ec4" strokeWidth="2.2" markerEnd={`url(#${uid}-purple)`} />

            <rect x="228" y="12" width="184" height="44" rx="10" fill="#fff3d9" stroke="#f2ba5a" strokeWidth="1.6" />
            <CLabel x={320} y={28} fill="#9c5c06" size={8.8}>2NF · NO PARTIAL DEPS</CLabel>
            <CLabel x={320} y={43} fill="#525e70" size={7.3} weight={700}>Non-keys depend on FULL PK</CLabel>

            <path d="M 416 34 L 436 34" stroke="#229680" strokeWidth="2.2" markerEnd={`url(#${uid}-teal)`} />

            <rect x="440" y="12" width="184" height="44" rx="10" fill="#e6faf3" stroke="#6ed4b4" strokeWidth="1.8" />
            <CLabel x={532} y={28} fill="#1a7d69" size={8.8}>3NF · NO TRANSITIVE DEPS</CLabel>
            <CLabel x={532} y={43} fill="#525e70" size={7.3} weight={700}>No non-key → non-key dependency</CLabel>

            {/* ERD TABLE 1: STUDENT */}
            <rect x="20" y="82" width="160" height="148" rx="12" fill="#fafbfd" stroke="#2282d4" strokeWidth="2" />
            <rect x="20" y="82" width="160" height="30" rx="11" fill="#e4f3ff" stroke="#2282d4" strokeWidth="1.6" />
            <CLabel x={100} y={101} fill="#145a99" size={9.5}>STUDENT</CLabel>
            <CLabel x={32} y={132} anchor="start" fill="#145a99" size={8.4}>🔑 StudentID (PK)</CLabel>
            <CLabel x={32} y={154} anchor="start" fill="#4f5b6b" size={8.2} weight={700}>FullName</CLabel>
            <CLabel x={32} y={176} anchor="start" fill="#4f5b6b" size={8.2} weight={700}>Email</CLabel>
            <CLabel x={32} y={198} anchor="start" fill="#4f5b6b" size={8.2} weight={700}>YearGroup</CLabel>

            {/* ERD TABLE 2: ENROLMENT (LINK TABLE RESOLVING M:N) */}
            <rect x="236" y="82" width="168" height="148" rx="12" fill="#fafbfd" stroke="#7d3ec4" strokeWidth="2" />
            <rect x="236" y="82" width="168" height="30" rx="11" fill="#f3eafd" stroke="#7d3ec4" strokeWidth="1.6" />
            <CLabel x={320} y={101} fill="#5c289c" size={9.5}>ENROLMENT (LINK)</CLabel>
            <CLabel x={248} y={132} anchor="start" fill="#5c289c" size={8.3}>🔑 StudentID (PK, FK)</CLabel>
            <CLabel x={248} y={154} anchor="start" fill="#5c289c" size={8.3}>🔑 CourseID (PK, FK)</CLabel>
            <CLabel x={248} y={176} anchor="start" fill="#4f5b6b" size={8.2} weight={700}>EnrolDate</CLabel>
            <CLabel x={248} y={198} anchor="start" fill="#4f5b6b" size={8.2} weight={700}>ExamGrade</CLabel>

            {/* ERD TABLE 3: COURSE */}
            <rect x="460" y="82" width="160" height="148" rx="12" fill="#fafbfd" stroke="#229680" strokeWidth="2" />
            <rect x="460" y="82" width="160" height="30" rx="11" fill="#e6faf3" stroke="#229680" strokeWidth="1.6" />
            <CLabel x={540} y={101} fill="#1a7d69" size={9.5}>COURSE</CLabel>
            <CLabel x={472} y={132} anchor="start" fill="#1a7d69" size={8.4}>🔑 CourseID (PK)</CLabel>
            <CLabel x={472} y={154} anchor="start" fill="#4f5b6b" size={8.2} weight={700}>CourseTitle</CLabel>
            <CLabel x={472} y={176} anchor="start" fill="#4f5b6b" size={8.2} weight={700}>SyllabusCode</CLabel>
            <CLabel x={472} y={198} anchor="start" fill="#4f5b6b" size={8.2} weight={700}>DepartmentID (FK)</CLabel>

            {/* 1:M Crow's foot connectors */}
            <line x1="180" y1="144" x2="236" y2="144" stroke="#556478" strokeWidth="2.1" />
            <line x1="190" y1="136" x2="190" y2="152" stroke="#556478" strokeWidth="2" />
            <path d="M 236 135 L 222 144 L 236 153" fill="none" stroke="#556478" strokeWidth="2" />
            <CLabel x={208} y={132} fill="#145a99" size={8}>1 : M</CLabel>

            <line x1="404" y1="144" x2="460" y2="144" stroke="#556478" strokeWidth="2.1" />
            <line x1="450" y1="136" x2="450" y2="152" stroke="#556478" strokeWidth="2" />
            <path d="M 404 135 L 418 144 L 404 153" fill="none" stroke="#556478" strokeWidth="2" />
            <CLabel x={432} y={132} fill="#1a7d69" size={8}>M : 1</CLabel>

            <CLabel x={320} y={242} fill="#525e70" size={7.6} weight={700}>Referential integrity: every Foreign Key must match an existing Primary Key (eliminates update/delete anomalies)</CLabel>
          </svg>
        );

      /* =====================================================================
       * 37. COMPILER PIPELINE & OS PROCESS STATE MACHINE (IGCSE & A-Level)
       * ===================================================================*/
      case 'compiler-pipeline-os':
        return (
          <svg
            viewBox="0 0 640 248"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Four-stage compiler pipeline (Lexical, Syntax, Code Generation, Optimisation) above the Operating System process state diagram (Ready, Running, Blocked)"
          >
            <ArrowMarkerDefs prefix={uid} colors={{ blue: '#1d7ac7', teal: '#229680', purple: '#7d3ec4', amber: '#d68816', coral: '#d95378', slate: '#556478' }} />

            {/* TOP SECTION: 4 STAGES OF COMPILATION */}
            <rect x="14" y="10" width="612" height="102" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <PillHeader cx={320} cy={29} width={236} text="4 STAGES OF COMPILATION" bg="#e4f3ff" stroke="#7bc0f7" color="#145a99" />

            {[
              { x: 26, bg: '#e4f3ff', st: '#2282d4', col: '#145a99', title: '1. LEXICAL', sub: 'Strip comments →', sub2: 'Token stream + SymTab' },
              { x: 178, bg: '#f3eafd', st: '#7d3ec4', col: '#5c289c', title: '2. SYNTAX', sub: 'Parse tree / BNF →', sub2: 'Grammar & type checks' },
              { x: 330, bg: '#fff3d9', st: '#d68816', col: '#9c5c06', title: '3. CODE GEN', sub: 'Object / machine →', sub2: 'Target opcode output' },
              { x: 482, bg: '#e6faf3', st: '#229680', col: '#1a7d69', title: '4. OPTIMISE', sub: 'Faster & smaller →', sub2: 'Remove redundant code' },
            ].map((st, idx) => (
              <g key={st.title}>
                <rect x={st.x} y="47" width="132" height="54" rx="10" fill={st.bg} stroke={st.st} strokeWidth="1.7" />
                <CLabel x={st.x + 66} y={63} fill={st.col} size={8.6}>{st.title}</CLabel>
                <CLabel x={st.x + 66} y={78} fill="#525e70" size={7.2} weight={700}>{st.sub}</CLabel>
                <CLabel x={st.x + 66} y={91} fill="#525e70" size={7.2} weight={700}>{st.sub2}</CLabel>
                {idx < 3 && (
                  <line x1={st.x + 134} y1="74" x2={st.x + 149} y2="74" stroke="#556478" strokeWidth="2.1" markerEnd={`url(#${uid}-slate)`} />
                )}
              </g>
            ))}

            {/* BOTTOM SECTION: OS PROCESS STATE MACHINE */}
            <rect x="14" y="120" width="612" height="120" rx="14" fill="#fafbfd" stroke="#d5dfec" strokeWidth="1.8" />
            <PillHeader cx={320} cy={139} width={276} text="OS PROCESS STATES & SCHEDULING" bg="#f3eafd" stroke="#c59ef0" color="#5c289c" />

            {/* READY */}
            <rect x="46" y="160" width="136" height="44" rx="12" fill="#e4f3ff" stroke="#2282d4" strokeWidth="2" />
            <CLabel x={114} y={178} fill="#145a99" size={10}>READY</CLabel>
            <CLabel x={114} y={193} fill="#525e70" size={7.4} weight={700}>Waiting in scheduler queue</CLabel>

            {/* RUNNING */}
            <rect x="252" y="160" width="136" height="44" rx="12" fill="#e6faf3" stroke="#229680" strokeWidth="2.2" />
            <CLabel x={320} y={178} fill="#1a7d69" size={10}>RUNNING</CLabel>
            <CLabel x={320} y={193} fill="#525e70" size={7.4} weight={700}>Executing on CPU core</CLabel>

            {/* BLOCKED */}
            <rect x="458" y="160" width="136" height="44" rx="12" fill="#fdebf0" stroke="#d95378" strokeWidth="2" />
            <CLabel x={526} y={178} fill="#b5375d" size={10}>BLOCKED</CLabel>
            <CLabel x={526} y={193} fill="#525e70" size={7.4} weight={700}>Waiting for I/O or event</CLabel>

            {/* Transitions */}
            <line x1="184" y1="173" x2="248" y2="173" stroke="#229680" strokeWidth="2.1" markerEnd={`url(#${uid}-teal)`} />
            <CLabel x={216} y={166} fill="#1a7d69" size={7.2}>DISPATCH</CLabel>

            <line x1="250" y1="191" x2="186" y2="191" stroke="#d68816" strokeWidth="2.1" markerEnd={`url(#${uid}-amber)`} />
            <CLabel x={216} y={204} fill="#9c5c06" size={7.2}>TIME SLICE</CLabel>

            <line x1="390" y1="182" x2="454" y2="182" stroke="#d95378" strokeWidth="2.1" markerEnd={`url(#${uid}-coral)`} />
            <CLabel x={422} y={174} fill="#b5375d" size={7.2}>I/O WAIT</CLabel>

            {/* Clean orthogonal/curved return channel with pill badge so text never overlaps line */}
            <path d="M 526 205 L 526 226 L 114 226 L 114 208" fill="none" stroke="#1d7ac7" strokeWidth="2" strokeDasharray="4 2.5" markerEnd={`url(#${uid}-blue)`} />
            <rect x="218" y="216" width="204" height="18" rx="9" fill="#e4f3ff" stroke="#7bc0f7" strokeWidth="1.2" />
            <CLabel x={320} y={228} fill="#145a99" size={7.2}>I/O COMPLETE INTERRUPT → READY QUEUE</CLabel>
          </svg>
        );
      case 'argand-complex-plane':
        return (
          <svg viewBox="0 0 640 250" role="img" aria-label="Argand diagram showing complex number modulus, argument, conjugate, and De Moivre rotation">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="230" rx="18" fill="#f7fbff" stroke="#d5e5f5" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#145a99" size={11.5}>ARGAND DIAGRAM — MODULUS, ARGUMENT &amp; DE MOIVRE’S THEOREM</CLabel>

            {/* Left Argand plane */}
            <rect x="26" y="42" width="330" height="184" rx="14" fill="#ffffff" stroke="#d5e5f5" strokeWidth="1.5" />
            {/* Axes */}
            <line x1="56" y1="138" x2="334" y2="138" stroke="#64748b" strokeWidth="1.8" markerEnd={`url(#${uid}-dark)`} />
            <line x1="160" y1="214" x2="160" y2="54" stroke="#64748b" strokeWidth="1.8" markerEnd={`url(#${uid}-dark)`} />
            <CLabel x={342} y={142} fill="#334155" size={9.5}>Re</CLabel>
            <CLabel x={160} y={50} fill="#334155" size={9.5}>Im</CLabel>
            <CLabel x={148} y={150} fill="#64748b" size={8.5}>O</CLabel>

            {/* Dashed projections for z = a + bi */}
            <line x1="274" y1="76" x2="274" y2="138" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
            <line x1="160" y1="76" x2="274" y2="76" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 3" />
            <CLabel x={274} y={152} fill="#145a99" size={8.8}>a</CLabel>
            <CLabel x={145} y={79} fill="#145a99" size={8.8}>bi</CLabel>

            {/* Vector z */}
            <line x1="160" y1="138" x2="270" y2="78" stroke="#1d7ac7" strokeWidth="2.8" markerEnd={`url(#${uid}-blue)`} />
            <circle cx="274" cy="76" r="4.5" fill="#1d7ac7" />
            <CLabel x={286} y={66} fill="#145a99" size={9.5}>z = a + bi</CLabel>
            <rect x="192" y="88" width="52" height="16" rx="8" fill="#e4f3ff" stroke="#7bc0f7" strokeWidth="1" />
            <CLabel x={218} y={99} fill="#145a99" size={8}>r = |z|</CLabel>

            {/* Argument arc */}
            <path d="M 192 138 A 32 32 0 0 0 187 122" fill="none" stroke="#229680" strokeWidth="2.2" />
            <CLabel x={202} y={128} fill="#1a7d69" size={9}>θ</CLabel>

            {/* Conjugate z* */}
            <line x1="160" y1="138" x2="270" y2="196" stroke="#d95378" strokeWidth="2.2" strokeDasharray="5 3" markerEnd={`url(#${uid}-coral)`} />
            <circle cx="274" cy="198" r="4" fill="#d95378" />
            <CLabel x={282} y={214} fill="#b5375d" size={9}>z* = a − bi</CLabel>
            <CLabel x={200} y={156} fill="#b5375d" size={8.5}>−θ</CLabel>

            {/* Right formula cards */}
            <rect x="372" y="42" width="242" height="56" rx="12" fill="#e4f3ff" stroke="#7bc0f7" strokeWidth="1.6" />
            <CLabel x={493} y={61} fill="#145a99" size={9.5}>POLAR &amp; EXPONENTIAL FORM</CLabel>
            <CLabel x={493} y={77} fill="#1e293b" size={8.4} weight={700}>z = r(cos θ + i sin θ) = r e^(iθ)</CLabel>
            <CLabel x={493} y={91} fill="#475569" size={7.8} weight={700}>r = √(a² + b²),  −π &lt; arg(z) ≤ π</CLabel>

            <rect x="372" y="106" width="242" height="56" rx="12" fill="#e6faf3" stroke="#5cc4af" strokeWidth="1.6" />
            <CLabel x={493} y={125} fill="#1a7d69" size={9.5}>DE MOIVRE’S THEOREM</CLabel>
            <CLabel x={493} y={141} fill="#1e293b" size={8.4} weight={700}>zⁿ = rⁿ (cos nθ + i sin nθ)</CLabel>
            <CLabel x={493} y={155} fill="#475569" size={7.6} weight={700}>Multiplying scales r and rotates by +θ</CLabel>

            <rect x="372" y="170" width="242" height="56" rx="12" fill="#f3ebff" stroke="#b69df8" strokeWidth="1.6" />
            <CLabel x={493} y={189} fill="#6d28d9" size={9.5}>CONJUGATE &amp; ROOTS PROPERTY</CLabel>
            <CLabel x={493} y={205} fill="#1e293b" size={8.2} weight={700}>z · z* = a² + b² = |z|² (always real)</CLabel>
            <CLabel x={493} y={219} fill="#475569" size={7.5} weight={700}>Real polynomials have conjugate root pairs</CLabel>
          </svg>
        );
      case 'matrix-transformation-2d':
        return (
          <svg viewBox="0 0 640 246" role="img" aria-label="2x2 matrix linear transformation of unit square into parallelogram with determinant area scale factor">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="226" rx="18" fill="#f8f7ff" stroke="#dfd7fb" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#5b21b6" size={11.5}>2×2 MATRIX LINEAR TRANSFORMATION &amp; DETERMINANT AREA FACTOR</CLabel>

            {/* Unit Square Panel */}
            <rect x="26" y="44" width="210" height="176" rx="14" fill="#ffffff" stroke="#dfd7fb" strokeWidth="1.5" />
            <CLabel x={131} y={62} fill="#145a99" size={9.2}>BEFORE: UNIT SQUARE (AREA = 1)</CLabel>
            <line x1="54" y1="184" x2="212" y2="184" stroke="#64748b" strokeWidth="1.6" markerEnd={`url(#${uid}-dark)`} />
            <line x1="78" y1="204" x2="78" y2="82" stroke="#64748b" strokeWidth="1.6" markerEnd={`url(#${uid}-dark)`} />
            <rect x="78" y="124" width="60" height="60" fill="#e4f3ff" stroke="#1d7ac7" strokeWidth="2.2" />
            <line x1="78" y1="184" x2="136" y2="184" stroke="#229680" strokeWidth="3" markerEnd={`url(#${uid}-teal)`} />
            <line x1="78" y1="184" x2="78" y2="126" stroke="#d95378" strokeWidth="3" markerEnd={`url(#${uid}-coral)`} />
            <CLabel x={144} y={198} fill="#1a7d69" size={8.2}>i = (1, 0)</CLabel>
            <CLabel x={108} y={114} fill="#b5375d" size={8.2}>j = (0, 1)</CLabel>
            <CLabel x={108} y={158} fill="#145a99" size={8.5}>Area = 1</CLabel>

            {/* Center Transformation Arrow + Matrix */}
            <rect x="252" y="76" width="136" height="94" rx="14" fill="#f3ebff" stroke="#8b5cf6" strokeWidth="1.8" />
            <CLabel x={320} y={96} fill="#5b21b6" size={9.2}>MATRIX M</CLabel>
            <CLabel x={320} y={118} fill="#1e293b" size={11}>[ a   b ]</CLabel>
            <CLabel x={320} y={136} fill="#1e293b" size={11}>[ c   d ]</CLabel>
            <CLabel x={320} y={158} fill="#6d28d9" size={8}>det(M) = ad − bc</CLabel>
            <line x1="238" y1="124" x2="250" y2="124" stroke="#6d28d9" strokeWidth="2.2" />
            <line x1="390" y1="124" x2="404" y2="124" stroke="#6d28d9" strokeWidth="2.2" markerEnd={`url(#${uid}-dark)`} />
            <rect x="246" y="182" width="148" height="34" rx="10" fill="#fef6e4" stroke="#eab308" strokeWidth="1.4" />
            <CLabel x={320} y={197} fill="#92400e" size={7.8}>det &lt; 0 ⇒ orientation reversed</CLabel>
            <CLabel x={320} y={209} fill="#92400e" size={7.6}>det = 0 ⇒ singular (no inverse)</CLabel>

            {/* Transformed Parallelogram Panel */}
            <rect x="406" y="44" width="208" height="176" rx="14" fill="#ffffff" stroke="#dfd7fb" strokeWidth="1.5" />
            <CLabel x={510} y={62} fill="#1a7d69" size={9.2}>AFTER: IMAGE (AREA = |det M|)</CLabel>
            <line x1="426" y1="184" x2="594" y2="184" stroke="#64748b" strokeWidth="1.6" markerEnd={`url(#${uid}-dark)`} />
            <line x1="448" y1="204" x2="448" y2="82" stroke="#64748b" strokeWidth="1.6" markerEnd={`url(#${uid}-dark)`} />
            <polygon points="448,184 532,162 568,100 484,122" fill="#e6faf3" stroke="#229680" strokeWidth="2.2" />
            <line x1="448" y1="184" x2="528" y2="163" stroke="#229680" strokeWidth="2.8" markerEnd={`url(#${uid}-teal)`} />
            <line x1="448" y1="184" x2="482" y2="125" stroke="#d95378" strokeWidth="2.8" markerEnd={`url(#${uid}-coral)`} />
            <CLabel x={552} y={176} fill="#1a7d69" size={8}>(a, c)</CLabel>
            <CLabel x={486} y={110} fill="#b5375d" size={8}>(b, d)</CLabel>
            <CLabel x={516} y={145} fill="#115e59" size={7.8}>Area = |ad − bc|</CLabel>
          </svg>
        );
      case 'normal-distribution-bell':
        return (
          <svg viewBox="0 0 640 248" role="img" aria-label="Normal distribution bell curve showing 68, 95, 99.7 percent intervals, z-score formula, and critical hypothesis test tails">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="228" rx="18" fill="#f7fbff" stroke="#d5e5f5" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#145a99" size={11.5}>NORMAL DISTRIBUTION N(μ, σ²), Z-SCORES &amp; HYPOTHESIS TEST TAILS</CLabel>

            {/* Shaded regions under bell curve */}
            {/* Full outer ±3σ */}
            <path d="M 60 184 C 120 182, 160 156, 200 112 C 236 72, 276 52, 320 52 C 364 52, 404 72, 440 112 C 480 156, 520 182, 580 184 Z" fill="#e4f3ff" />
            {/* Middle ±2σ */}
            <path d="M 148 184 L 148 160 C 175 142, 198 112, 224 86 C 254 58, 286 52, 320 52 C 354 52, 386 58, 416 86 C 442 112, 465 142, 492 160 L 492 184 Z" fill="#cde8ff" />
            {/* Inner ±1σ */}
            <path d="M 234 184 L 234 80 C 260 58, 290 52, 320 52 C 350 52, 380 58, 406 80 L 406 184 Z" fill="#a8d5fc" />
            {/* Critical rejection tails */}
            <path d="M 60 184 C 90 183, 118 176, 148 160 L 148 184 Z" fill="#f9bfd0" />
            <path d="M 492 160 C 522 176, 550 183, 580 184 L 492 184 Z" fill="#f9bfd0" />

            {/* Bell outline */}
            <path d="M 60 184 C 120 182, 160 156, 200 112 C 236 72, 276 52, 320 52 C 364 52, 404 72, 440 112 C 480 156, 520 182, 580 184" fill="none" stroke="#145a99" strokeWidth="2.8" />
            {/* Baseline & mean line */}
            <line x1="48" y1="184" x2="592" y2="184" stroke="#334155" strokeWidth="1.8" />
            <line x1="320" y1="48" x2="320" y2="184" stroke="#145a99" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="234" y1="80" x2="234" y2="184" stroke="#2282d4" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="406" y1="80" x2="406" y2="184" stroke="#2282d4" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="148" y1="160" x2="148" y2="184" stroke="#d95378" strokeWidth="1.5" />
            <line x1="492" y1="160" x2="492" y2="184" stroke="#d95378" strokeWidth="1.5" />

            {/* Axis ticks */}
            <CLabel x={92} y={199} fill="#64748b" size={8}>μ − 3σ</CLabel>
            <CLabel x={148} y={199} fill="#b5375d" size={8.2}>μ − 2σ</CLabel>
            <CLabel x={234} y={199} fill="#145a99" size={8.2}>μ − σ</CLabel>
            <CLabel x={320} y={199} fill="#0f172a" size={9}>μ (z = 0)</CLabel>
            <CLabel x={406} y={199} fill="#145a99" size={8.2}>μ + σ</CLabel>
            <CLabel x={492} y={199} fill="#b5375d" size={8.2}>μ + 2σ</CLabel>
            <CLabel x={548} y={199} fill="#64748b" size={8}>μ + 3σ</CLabel>

            {/* Percentage callouts */}
            <rect x="281" y="102" width="78" height="20" rx="10" fill="#ffffff" stroke="#2282d4" strokeWidth="1.3" />
            <CLabel x={320} y={115} fill="#145a99" size={8.5}>68% (±1σ)</CLabel>
            <rect x="276" y="138" width="88" height="20" rx="10" fill="#ffffff" stroke="#2282d4" strokeWidth="1.3" />
            <CLabel x={320} y={151} fill="#145a99" size={8.5}>95% (±1.96σ)</CLabel>

            {/* Tail badges */}
            <rect x="44" y="128" width="96" height="24" rx="9" fill="#fdebf0" stroke="#d95378" strokeWidth="1.3" />
            <CLabel x={92} y={143} fill="#b5375d" size={7.6}>Reject H₀ (2.5%)</CLabel>
            <rect x="500" y="128" width="96" height="24" rx="9" fill="#fdebf0" stroke="#d95378" strokeWidth="1.3" />
            <CLabel x={548} y={143} fill="#b5375d" size={7.6}>Reject H₀ (2.5%)</CLabel>

            {/* Bottom formula strip */}
            <rect x="130" y="210" width="380" height="20" rx="10" fill="#e6faf3" stroke="#5cc4af" strokeWidth="1.2" />
            <CLabel x={320} y={223} fill="#115e59" size={8.2}>Standardisation: z = (x − μ) / σ   |   Sample mean: Z = (x̄ − μ) / (σ / √n)</CLabel>
          </svg>
        );
      case 'titration-ph-curve':
        return (
          <svg viewBox="0 0 640 250" role="img" aria-label="Strong acid-strong base and weak acid-strong base pH titration curves showing equivalence point, buffer region, and indicator ranges">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="230" rx="18" fill="#f7fcfa" stroke="#ccebe2" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#115e59" size={11.5}>ACID–BASE TITRATION pH CURVES, BUFFER REGION &amp; INDICATORS</CLabel>

            {/* Graph Area */}
            <rect x="30" y="42" width="376" height="184" rx="12" fill="#ffffff" stroke="#d1e7e0" strokeWidth="1.5" />
            {/* Indicator shaded bands */}
            <rect x="74" y="88" width="316" height="18" fill="#fdebf0" opacity="0.75" />
            <rect x="74" y="160" width="316" height="16" fill="#fef6e4" opacity="0.85" />
            <CLabel x={338} y={100} fill="#b5375d" size={7.2}>Phenolphthalein (8.3–10)</CLabel>
            <CLabel x={342} y={171} fill="#92400e" size={7.2}>Methyl orange (3.1–4.4)</CLabel>

            {/* Axes */}
            <line x1="74" y1="202" x2="394" y2="202" stroke="#334155" strokeWidth="1.8" markerEnd={`url(#${uid}-dark)`} />
            <line x1="74" y1="202" x2="74" y2="54" stroke="#334155" strokeWidth="1.8" markerEnd={`url(#${uid}-dark)`} />
            <CLabel x={54} y={62} fill="#334155" size={8}>pH 14</CLabel>
            <CLabel x={56} y={131} fill="#334155" size={8}>pH 7</CLabel>
            <CLabel x={58} y={202} fill="#334155" size={8}>pH 0</CLabel>
            <CLabel x={234} y={219} fill="#334155" size={8.4}>Volume of NaOH added (cm³)</CLabel>

            {/* Equivalence volume dashed vertical */}
            <line x1="226" y1="58" x2="226" y2="202" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 3" />
            <CLabel x={255} y={196} fill="#145a99" size={7.8}>25.0 cm³</CLabel>

            {/* Strong Acid + Strong Base curve (blue) */}
            <path d="M 74 192 C 136 190, 200 186, 218 170 C 224 152, 226 116, 232 82 C 242 66, 300 63, 386 62" fill="none" stroke="#1d7ac7" strokeWidth="2.8" />
            {/* Weak Acid + Strong Base curve (teal) */}
            <path d="M 74 172 C 110 156, 178 150, 214 140 C 223 130, 226 102, 232 82 C 242 66, 300 63, 386 62" fill="none" stroke="#229680" strokeWidth="2.8" strokeDasharray="6 3" />

            {/* Key Points */}
            <circle cx="226" cy="128" r="4.5" fill="#1d7ac7" />
            <circle cx="226" cy="108" r="4.5" fill="#229680" />
            <circle cx="150" cy="152" r="4" fill="#d68816" />
            <rect x="92" y="128" width="108" height="17" rx="8" fill="#fef6e4" stroke="#eab308" strokeWidth="1.1" />
            <CLabel x={146} y={139} fill="#92400e" size={7.3}>Half-eq: pH = pKₐ</CLabel>

            {/* Right Key Cards */}
            <rect x="418" y="42" width="198" height="56" rx="12" fill="#e4f3ff" stroke="#7bc0f7" strokeWidth="1.5" />
            <CLabel x={517} y={60} fill="#145a99" size={9}>STRONG ACID + STRONG BASE</CLabel>
            <CLabel x={517} y={76} fill="#1e293b" size={7.8} weight={700}>Starts pH ~1; vertical jump pH 3–11</CLabel>
            <CLabel x={517} y={90} fill="#475569" size={7.5} weight={700}>Equivalence = 7.0 (both indicators work)</CLabel>

            <rect x="418" y="106" width="198" height="56" rx="12" fill="#e6faf3" stroke="#5cc4af" strokeWidth="1.5" />
            <CLabel x={517} y={124} fill="#1a7d69" size={9}>WEAK ACID + STRONG BASE</CLabel>
            <CLabel x={517} y={140} fill="#1e293b" size={7.8} weight={700}>Buffer zone resists pH change; eq pH ~9</CLabel>
            <CLabel x={517} y={154} fill="#475569" size={7.5} weight={700}>Use Phenolphthalein ONLY (in jump)</CLabel>

            <rect x="418" y="170" width="198" height="56" rx="12" fill="#f3ebff" stroke="#b69df8" strokeWidth="1.5" />
            <CLabel x={517} y={188} fill="#6d28d9" size={9}>HALF-EQUIVALENCE RULE</CLabel>
            <CLabel x={517} y={204} fill="#1e293b" size={7.8} weight={700}>At ½ V_eq: [HA] = [A⁻] ⇒ pH = pKₐ</CLabel>
            <CLabel x={517} y={218} fill="#475569" size={7.5} weight={700}>Kₐ = 10^(−pKₐ) from graph directly</CLabel>
          </svg>
        );
      case 'organic-reaction-pathway':
        return (
          <svg viewBox="0 0 640 250" role="img" aria-label="Organic chemistry synthesis pathway map connecting alkanes, alkenes, halogenoalkanes, alcohols, aldehydes, carboxylic acids, and esters">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="230" rx="18" fill="#fbfaff" stroke="#e2daf9" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#5b21b6" size={11.5}>ORGANIC SYNTHESIS PATHWAY MAP (IGCSE 0620 &amp; A-LEVEL 9701)</CLabel>

            {/* Row 1 Nodes */}
            <rect x="30" y="52" width="118" height="44" rx="12" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.8" />
            <CLabel x={89} y={70} fill="#1e293b" size={9.5}>ALKANE</CLabel>
            <CLabel x={89} y={85} fill="#475569" size={7.5} weight={700}>CₙH₂ₙ₊₂ (saturated)</CLabel>

            <rect x="256" y="52" width="128" height="44" rx="12" fill="#e4f3ff" stroke="#2282d4" strokeWidth="1.8" />
            <CLabel x={320} y={70} fill="#145a99" size={9.5}>HALOGENOALKANE</CLabel>
            <CLabel x={320} y={85} fill="#475569" size={7.5} weight={700}>R−X (polar Cδ⁺−Xδ⁻)</CLabel>

            <rect x="492" y="52" width="118" height="44" rx="12" fill="#e6faf3" stroke="#229680" strokeWidth="1.8" />
            <CLabel x={551} y={70} fill="#1a7d69" size={9.5}>ALCOHOL</CLabel>
            <CLabel x={551} y={85} fill="#475569" size={7.5} weight={700}>R−OH (1° / 2° / 3°)</CLabel>

            {/* Row 2 Nodes */}
            <rect x="30" y="168" width="118" height="44" rx="12" fill="#fef6e4" stroke="#d68816" strokeWidth="1.8" />
            <CLabel x={89} y={186} fill="#92400e" size={9.5}>ALKENE</CLabel>
            <CLabel x={89} y={201} fill="#525e70" size={7.5} weight={700}>C=C π-bond</CLabel>

            <rect x="256" y="168" width="128" height="44" rx="12" fill="#fdebf0" stroke="#d95378" strokeWidth="1.8" />
            <CLabel x={320} y={186} fill="#b5375d" size={9.5}>CARBOXYLIC ACID</CLabel>
            <CLabel x={320} y={201} fill="#525e70" size={7.5} weight={700}>R−COOH (weak acid)</CLabel>

            <rect x="492" y="168" width="118" height="44" rx="12" fill="#f3ebff" stroke="#8b5cf6" strokeWidth="1.8" />
            <CLabel x={551} y={186} fill="#5b21b6" size={9.5}>ESTER</CLabel>
            <CLabel x={551} y={201} fill="#525e70" size={7.5} weight={700}>R−COO−R′ (fruity)</CLabel>

            {/* Arrows & Reagent Pills */}
            {/* Alkane -> Halogenoalkane */}
            <line x1="150" y1="74" x2="252" y2="74" stroke="#2282d4" strokeWidth="2.1" markerEnd={`url(#${uid}-blue)`} />
            <rect x="164" y="54" width="76" height="16" rx="8" fill="#ffffff" stroke="#7bc0f7" strokeWidth="1" />
            <CLabel x={202} y={65} fill="#145a99" size={7.1}>Cl₂ + UV light</CLabel>

            {/* Halogenoalkane -> Alcohol */}
            <line x1="386" y1="74" x2="488" y2="74" stroke="#229680" strokeWidth="2.1" markerEnd={`url(#${uid}-teal)`} />
            <rect x="394" y="54" width="88" height="16" rx="8" fill="#ffffff" stroke="#5cc4af" strokeWidth="1" />
            <CLabel x={438} y={65} fill="#1a7d69" size={7.1}>NaOH(aq), heat</CLabel>

            {/* Alkene -> Alkane */}
            <line x1="89" y1="166" x2="89" y2="100" stroke="#64748b" strokeWidth="2.1" markerEnd={`url(#${uid}-dark)`} />
            <rect x="36" y="124" width="106" height="18" rx="9" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
            <CLabel x={89} y={136} fill="#334155" size={7.2}>H₂, Ni catalyst 150 °C</CLabel>

            {/* Alkene -> Halogenoalkane */}
            <line x1="148" y1="170" x2="262" y2="98" stroke="#d68816" strokeWidth="2.1" markerEnd={`url(#${uid}-amber)`} />
            <rect x="174" y="122" width="62" height="16" rx="8" fill="#fef6e4" stroke="#eab308" strokeWidth="1" />
            <CLabel x={205} y={133} fill="#92400e" size={7.1}>HX / Br₂</CLabel>

            {/* Alcohol -> Carboxylic Acid (oxidation) */}
            <line x1="494" y1="96" x2="378" y2="166" stroke="#d95378" strokeWidth="2.1" markerEnd={`url(#${uid}-coral)`} />
            <rect x="364" y="114" width="144" height="24" rx="10" fill="#fdebf0" stroke="#f09bb4" strokeWidth="1.1" />
            <CLabel x={436} y={124} fill="#b5375d" size={7.1}>H⁺/Cr₂O₇²⁻ reflux (1°)</CLabel>
            <CLabel x={436} y={134} fill="#7a2640" size={6.8}>Distil → Aldehyde | 2° → Ketone</CLabel>

            {/* Carboxylic Acid -> Ester */}
            <line x1="386" y1="190" x2="488" y2="190" stroke="#8b5cf6" strokeWidth="2.1" markerEnd={`url(#${uid}-dark)`} />
            <rect x="394" y="168" width="88" height="18" rx="9" fill="#f3ebff" stroke="#b69df8" strokeWidth="1" />
            <CLabel x={438} y={180} fill="#5b21b6" size={7.1}>ROH + H₂SO₄</CLabel>

            {/* Alcohol -> Alkene dehydration note */}
            <rect x="164" y="220" width="312" height="16" rx="8" fill="#e6faf3" stroke="#5cc4af" strokeWidth="1" />
            <CLabel x={320} y={231} fill="#115e59" size={7.2}>Alkene + H₂O(g) (H₃PO₄, 300 °C) ⇌ Alcohol (dehydration via conc. H₂SO₄ / Al₂O₃)</CLabel>
          </svg>
        );
      case 'hydrological-drainage-basin':
        return (
          <svg viewBox="0 0 640 252" role="img" aria-label="Drainage basin hydrological cycle stores and flows paired with a storm hydrograph">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="232" rx="18" fill="#f5fbff" stroke="#cde4f7" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#145a99" size={11.5}>DRAINAGE BASIN HYDROLOGICAL SYSTEM &amp; STORM HYDROGRAPH</CLabel>

            {/* Left panel: Basin stores & transfers */}
            <rect x="24" y="42" width="300" height="186" rx="14" fill="#ffffff" stroke="#cde4f7" strokeWidth="1.5" />
            <CLabel x={174} y={59} fill="#145a99" size={9}>OPEN SYSTEM: INPUTS, STORES &amp; FLOWS</CLabel>

            <rect x="104" y="68" width="140" height="26" rx="10" fill="#e4f3ff" stroke="#2282d4" strokeWidth="1.6" />
            <CLabel x={174} y={84} fill="#145a99" size={8.4}>PRECIPITATION (INPUT)</CLabel>

            <line x1="174" y1="94" x2="174" y2="112" stroke="#2282d4" strokeWidth="2" markerEnd={`url(#${uid}-blue)`} />

            <rect x="40" y="114" width="122" height="32" rx="10" fill="#e6faf3" stroke="#229680" strokeWidth="1.5" />
            <CLabel x={101} y={128} fill="#1a7d69" size={8}>Interception &amp; Surface</CLabel>
            <CLabel x={101} y={140} fill="#525e70" size={7} weight={700}>Overland Flow (Fast)</CLabel>

            <rect x="186" y="114" width="124" height="32" rx="10" fill="#fef6e4" stroke="#d68816" strokeWidth="1.5" />
            <CLabel x={248} y={128} fill="#92400e" size={8}>Soil Moisture Store</CLabel>
            <CLabel x={248} y={140} fill="#525e70" size={7} weight={700}>Infiltration → Throughflow</CLabel>

            <line x1="248" y1="146" x2="248" y2="168" stroke="#d68816" strokeWidth="1.8" markerEnd={`url(#${uid}-amber)`} />
            <CLabel x={286} y={160} fill="#92400e" size={6.8}>Percolation</CLabel>

            <rect x="40" y="170" width="122" height="44" rx="10" fill="#e4f3ff" stroke="#145a99" strokeWidth="1.6" />
            <CLabel x={101} y={188} fill="#145a99" size={8.2}>RIVER CHANNEL</CLabel>
            <CLabel x={101} y={202} fill="#475569" size={7.1} weight={700}>Output: Runoff + Evap.</CLabel>

            <rect x="186" y="170" width="124" height="44" rx="10" fill="#f3ebff" stroke="#8b5cf6" strokeWidth="1.5" />
            <CLabel x={248} y={188} fill="#5b21b6" size={8}>Groundwater Store</CLabel>
            <CLabel x={248} y={202} fill="#475569" size={7} weight={700}>Baseflow (Slow)</CLabel>

            <line x1="101" y1="146" x2="101" y2="168" stroke="#229680" strokeWidth="1.8" markerEnd={`url(#${uid}-teal)`} />
            <line x1="186" y1="192" x2="164" y2="192" stroke="#6d28d9" strokeWidth="1.8" markerEnd={`url(#${uid}-dark)`} />

            {/* Right panel: Storm Hydrograph */}
            <rect x="338" y="42" width="278" height="186" rx="14" fill="#ffffff" stroke="#cde4f7" strokeWidth="1.5" />
            <CLabel x={477} y={59} fill="#145a99" size={9}>STORM HYDROGRAPH (FLASHY VS SUBDUED)</CLabel>
            <line x1="368" y1="198" x2="600" y2="198" stroke="#334155" strokeWidth="1.7" markerEnd={`url(#${uid}-dark)`} />
            <line x1="368" y1="198" x2="368" y2="72" stroke="#334155" strokeWidth="1.7" markerEnd={`url(#${uid}-dark)`} />
            <CLabel x={355} y={136} fill="#334155" size={7.2}>Q</CLabel>
            <CLabel x={486} y={214} fill="#334155" size={7.8}>Time (hours)</CLabel>

            {/* Rainfall bar chart */}
            <rect x="386" y="176" width="14" height="22" fill="#93c5fd" />
            <rect x="402" y="152" width="14" height="46" fill="#2563eb" />
            <rect x="418" y="172" width="14" height="26" fill="#93c5fd" />

            {/* Baseflow line */}
            <path d="M 368 186 Q 486 184 596 182" fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Flashy hydrograph curve */}
            <path d="M 368 186 C 410 184, 444 150, 474 88 C 492 104, 526 164, 596 180" fill="none" stroke="#d95378" strokeWidth="2.8" />
            <circle cx="474" cy="88" r="4" fill="#d95378" />
            <CLabel x={534} y={86} fill="#b5375d" size={7.8}>Peak Discharge</CLabel>

            {/* Lag time bracket */}
            <line x1="409" y1="114" x2="474" y2="114" stroke="#229680" strokeWidth="2" />
            <line x1="409" y1="108" x2="409" y2="152" stroke="#229680" strokeWidth="1.2" strokeDasharray="3 2" />
            <line x1="474" y1="92" x2="474" y2="120" stroke="#229680" strokeWidth="1.2" strokeDasharray="3 2" />
            <rect x="414" y="98" width="54" height="14" rx="7" fill="#e6faf3" stroke="#5cc4af" strokeWidth="1" />
            <CLabel x={441} y={108} fill="#115e59" size={7.1}>Lag Time</CLabel>
            <CLabel x={424} y={134} fill="#b5375d" size={7}>Rising</CLabel>
            <CLabel x={560} y={134} fill="#145a99" size={7}>Recession limb</CLabel>
          </svg>
        );
      case 'coastal-landforms-processes':
        return (
          <svg viewBox="0 0 640 248" role="img" aria-label="Coastal headland erosion sequence and longshore drift spit formation">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="228" rx="18" fill="#f5fbff" stroke="#cce4f7" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#145a99" size={11.5}>COASTAL PROCESSES: HEADLAND EROSION &amp; LONGSHORE DRIFT SPIT</CLabel>

            {/* Left Panel: Headland Erosion Sequence */}
            <rect x="24" y="42" width="292" height="184" rx="14" fill="#ffffff" stroke="#cde4f7" strokeWidth="1.5" />
            <CLabel x={170} y={60} fill="#145a99" size={9}>HEADLAND EROSION SEQUENCE</CLabel>
            {/* Sea */}
            <rect x="34" y="162" width="272" height="52" rx="8" fill="#dbeafe" />
            {/* Headland Cliff + Cave + Arch + Stack + Stump */}
            <path d="M 38 164 L 38 86 L 120 86 L 136 116 L 154 116 L 164 164 L 146 164 L 140 138 L 122 138 L 116 164 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="1.8" />
            {/* Cave opening */}
            <path d="M 70 164 C 70 138, 96 138, 96 164 Z" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.3" />
            {/* Stack */}
            <polygon points="196,164 202,102 224,104 228,164" fill="#fef3c7" stroke="#b45309" strokeWidth="1.8" />
            {/* Stump */}
            <polygon points="256,164 260,144 282,146 286,164" fill="#fde68a" stroke="#b45309" strokeWidth="1.8" />

            <CLabel x={62} y={78} fill="#92400e" size={7.5}>1. Crack</CLabel>
            <CLabel x={84} y={178} fill="#145a99" size={7.4}>2. Cave</CLabel>
            <CLabel x={156} y={108} fill="#92400e" size={7.5}>3. Arch</CLabel>
            <CLabel x={212} y={94} fill="#92400e" size={7.5}>4. Stack</CLabel>
            <CLabel x={271} y={136} fill="#92400e" size={7.5}>5. Stump</CLabel>
            <CLabel x={170} y={204} fill="#1e3a8a" size={7.2} weight={700}>Hydraulic action + Abrasion + Wave-cut notch</CLabel>

            {/* Right Panel: Longshore Drift & Spit */}
            <rect x="330" y="42" width="286" height="184" rx="14" fill="#ffffff" stroke="#cde4f7" strokeWidth="1.5" />
            <CLabel x={473} y={60} fill="#1a7d69" size={9}>LONGSHORE DRIFT &amp; RECURVED SPIT</CLabel>
            {/* Sea background */}
            <rect x="340" y="70" width="266" height="144" rx="8" fill="#e0f2fe" />
            {/* Coastline + Spit */}
            <path d="M 340 162 L 456 162 L 456 214 L 340 214 Z" fill="#dcfce7" stroke="#15803d" strokeWidth="1.6" />
            {/* Spit & Hook */}
            <path d="M 454 162 L 560 144 C 584 140, 588 164, 566 172 L 552 162 L 454 176 Z" fill="#fde68a" stroke="#b45309" strokeWidth="1.8" />
            {/* Salt Marsh behind spit */}
            <ellipse cx="516" cy="186" rx="34" ry="13" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.2" strokeDasharray="3 2" />
            <CLabel x={516} y={189} fill="#166534" size={7.2}>Salt Marsh</CLabel>

            {/* Zig-zag Swash & Backwash arrows */}
            <path d="M 352 130 L 372 156 L 372 132 L 392 156 L 392 132 L 412 156 L 412 132 L 432 156" fill="none" stroke="#1d7ac7" strokeWidth="2.1" />
            <line x1="350" y1="98" x2="432" y2="98" stroke="#d95378" strokeWidth="2.2" markerEnd={`url(#${uid}-coral)`} />
            <rect x="352" y="78" width="128" height="15" rx="7" fill="#fdebf0" stroke="#f09bb4" strokeWidth="1" />
            <CLabel x={416} y={88} fill="#b5375d" size={7}>Prevailing Wind → LSD</CLabel>
            <CLabel x={552} y={128} fill="#92400e" size={7.4}>Recurved Hook</CLabel>
            <CLabel x={398} y={190} fill="#166534" size={7.4}>Headland / Coast</CLabel>
          </svg>
        );
      case 'historical-source-provenance':
        return (
          <svg viewBox="0 0 640 246" role="img" aria-label="Cambridge History Paper 1, 2, and 3 source provenance, contextual cross-referencing, and historiographical evaluation framework">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="226" rx="18" fill="#fffaf5" stroke="#f3dcc2" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#9a3412" size={11.5}>CAMBRIDGE HISTORICAL SOURCE &amp; INTERPRETATION EVALUATION</CLabel>

            {/* 4 connected evaluation stages */}
            <rect x="28" y="54" width="132" height="96" rx="14" fill="#e4f3ff" stroke="#2282d4" strokeWidth="1.8" />
            <CLabel x={94} y={74} fill="#145a99" size={9.2}>1. PROVENANCE</CLabel>
            <CLabel x={94} y={93} fill="#334155" size={7.5} weight={700}>Who wrote it?</CLabel>
            <CLabel x={94} y={108} fill="#334155" size={7.5} weight={700}>When &amp; where?</CLabel>
            <CLabel x={94} y={123} fill="#334155" size={7.5} weight={700}>Audience &amp; motive?</CLabel>
            <CLabel x={94} y={138} fill="#145a99" size={7.2}>Avoid generic “biased”!</CLabel>

            <rect x="180" y="54" width="132" height="96" rx="14" fill="#e6faf3" stroke="#229680" strokeWidth="1.8" />
            <CLabel x={246} y={74} fill="#1a7d69" size={9.2}>2. CONTENT &amp; TONE</CLabel>
            <CLabel x={246} y={93} fill="#334155" size={7.5} weight={700}>Explicit claims &amp; quotes</CLabel>
            <CLabel x={246} y={108} fill="#334155" size={7.5} weight={700}>Subtext &amp; omissions</CLabel>
            <CLabel x={246} y={123} fill="#334155" size={7.5} weight={700}>Emotive vs measured</CLabel>
            <CLabel x={246} y={138} fill="#1a7d69" size={7.2}>Test utility for Q focus</CLabel>

            <rect x="332" y="54" width="132" height="96" rx="14" fill="#fef6e4" stroke="#d68816" strokeWidth="1.8" />
            <CLabel x={398} y={74} fill="#92400e" size={9.2}>3. CONTEXT CHECK</CLabel>
            <CLabel x={398} y={93} fill="#334155" size={7.5} weight={700}>Cross-check other</CLabel>
            <CLabel x={398} y={108} fill="#334155" size={7.5} weight={700}>sources (agree/clash)</CLabel>
            <CLabel x={398} y={123} fill="#334155" size={7.5} weight={700}>Test against dated</CLabel>
            <CLabel x={398} y={138} fill="#92400e" size={7.2}>historical knowledge</CLabel>

            <rect x="484" y="54" width="128" height="96" rx="14" fill="#f3ebff" stroke="#8b5cf6" strokeWidth="1.8" />
            <CLabel x={548} y={74} fill="#5b21b6" size={9.2}>4. JUDGEMENT</CLabel>
            <CLabel x={548} y={93} fill="#334155" size={7.5} weight={700}>Weigh reliability vs</CLabel>
            <CLabel x={548} y={108} fill="#334155" size={7.5} weight={700}>usefulness as evidence</CLabel>
            <CLabel x={548} y={123} fill="#334155" size={7.5} weight={700}>Group sources by view</CLabel>
            <CLabel x={548} y={138} fill="#5b21b6" size={7.2}>Reach sustained verdict</CLabel>

            {/* Arrows between boxes */}
            <line x1="162" y1="102" x2="177" y2="102" stroke="#145a99" strokeWidth="2.1" markerEnd={`url(#${uid}-blue)`} />
            <line x1="314" y1="102" x2="329" y2="102" stroke="#1a7d69" strokeWidth="2.1" markerEnd={`url(#${uid}-teal)`} />
            <line x1="466" y1="102" x2="481" y2="102" stroke="#d68816" strokeWidth="2.1" markerEnd={`url(#${uid}-amber)`} />

            {/* Bottom Paper 3 Historiography Bar */}
            <rect x="28" y="168" width="584" height="52" rx="12" fill="#fdebf0" stroke="#e89cb2" strokeWidth="1.5" />
            <CLabel x={320} y={186} fill="#b5375d" size={9.2}>A-LEVEL PAPER 3 HISTORIOGRAPHICAL INTERPRETATIONS</CLabel>
            <CLabel x={320} y={204} fill="#334155" size={8} weight={700}>Big Message (Main Thesis)  →  Supporting Sub-Arguments  →  Historian’s School (e.g. Intentionalist / Structuralist / Post-Revisionist)</CLabel>
          </svg>
        );
      case 'sociological-perspectives-grid':
        return (
          <svg viewBox="0 0 640 250" role="img" aria-label="2x2 matrix of major sociological perspectives comparing structural consensus, structural conflict, micro interactionism, and postmodernism">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="230" rx="18" fill="#fbfaff" stroke="#e0d6fa" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#5b21b6" size={11.5}>SOCIOLOGICAL PERSPECTIVES MATRIX (STRUCTURE VS AGENCY)</CLabel>

            {/* Axis labels */}
            <CLabel x={198} y={50} fill="#145a99" size={8.6}>CONSENSUS / ORDER</CLabel>
            <CLabel x={464} y={50} fill="#b5375d" size={8.6}>CONFLICT / FRAGMENTATION</CLabel>

            {/* Quadrant 1: Functionalism */}
            <rect x="74" y="58" width="250" height="80" rx="12" fill="#e4f3ff" stroke="#2282d4" strokeWidth="1.8" />
            <CLabel x={199} y={76} fill="#145a99" size={9.6}>FUNCTIONALISM (MACRO)</CLabel>
            <CLabel x={199} y={93} fill="#334155" size={7.8} weight={700}>Durkheim, Parsons, Merton • Organic analogy</CLabel>
            <CLabel x={199} y={108} fill="#475569" size={7.5} weight={700}>Value consensus, social solidarity, meritocracy</CLabel>
            <CLabel x={199} y={123} fill="#145a99" size={7.3}>Methods: Positivism, official stats, surveys</CLabel>

            {/* Quadrant 2: Marxism & Feminism */}
            <rect x="340" y="58" width="270" height="80" rx="12" fill="#fdebf0" stroke="#d95378" strokeWidth="1.8" />
            <CLabel x={475} y={76} fill="#b5375d" size={9.6}>MARXISM &amp; FEMINISM (MACRO)</CLabel>
            <CLabel x={475} y={93} fill="#334155" size={7.8} weight={700}>Marx, Althusser, Bourdieu • Oakley, Walby</CLabel>
            <CLabel x={475} y={108} fill="#475569" size={7.5} weight={700}>Class exploitation, ideology &amp; patriarchy</CLabel>
            <CLabel x={475} y={123} fill="#b5375d" size={7.3}>Critiques false consciousness &amp; structural power</CLabel>

            {/* Quadrant 3: Interactionism */}
            <rect x="74" y="148" width="250" height="80" rx="12" fill="#e6faf3" stroke="#229680" strokeWidth="1.8" />
            <CLabel x={199} y={166} fill="#1a7d69" size={9.6}>INTERACTIONISM (MICRO)</CLabel>
            <CLabel x={199} y={183} fill="#334155" size={7.8} weight={700}>Weber (Verstehen), Mead, Goffman, Becker</CLabel>
            <CLabel x={199} y={198} fill="#475569" size={7.5} weight={700}>Social agency, labelling, self-fulfilling prophecy</CLabel>
            <CLabel x={199} y={213} fill="#1a7d69" size={7.3}>Methods: Interpretivism, ethnography, interviews</CLabel>

            {/* Quadrant 4: Postmodernism */}
            <rect x="340" y="148" width="270" height="80" rx="12" fill="#f3ebff" stroke="#8b5cf6" strokeWidth="1.8" />
            <CLabel x={475} y={166} fill="#5b21b6" size={9.6}>POSTMODERNISM &amp; LATE MODERNITY</CLabel>
            <CLabel x={475} y={183} fill="#334155" size={7.8} weight={700}>Lyotard, Baudrillard, Bauman, Giddens, Beck</CLabel>
            <CLabel x={475} y={198} fill="#475569" size={7.5} weight={700}>End of metanarratives, pick-and-mix identity</CLabel>
            <CLabel x={475} y={213} fill="#5b21b6" size={7.3}>Globalisation, hyperreality &amp; reflexive choice</CLabel>

            {/* Vertical side badges */}
            <rect x="20" y="72" width="44" height="52" rx="10" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.2" />
            <CLabel x={42} y={96} fill="#334155" size={7.6}>MACRO</CLabel>
            <CLabel x={42} y={109} fill="#64748b" size={6.8}>Structure</CLabel>

            <rect x="20" y="162" width="44" height="52" rx="10" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.2" />
            <CLabel x={42} y={186} fill="#334155" size={7.6}>MICRO</CLabel>
            <CLabel x={42} y={199} fill="#64748b" size={6.8}>Agency</CLabel>
          </svg>
        );
      case 'narrative-dramatic-arc':
        return (
          <svg viewBox="0 0 640 248" role="img" aria-label="Freytag dramatic and narrative structure arc with literary craft annotations">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="228" rx="18" fill="#fdf9ff" stroke="#e9d8fd" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#6d28d9" size={11.5}>NARRATIVE &amp; DRAMATIC STRUCTURE ARC (WRITER’S STRUCTURAL CRAFT)</CLabel>

            {/* Arc polyline / curve */}
            <path d="M 46 186 L 136 186 L 320 72 L 486 186 L 594 186" fill="none" stroke="#8b5cf6" strokeWidth="3.2" strokeLinejoin="round" />

            {/* Stage nodes */}
            <circle cx="88" cy="186" r="6" fill="#2282d4" />
            <circle cx="152" cy="176" r="6" fill="#229680" />
            <circle cx="236" cy="124" r="6" fill="#d68816" />
            <circle cx="320" cy="72" r="7.5" fill="#d95378" />
            <circle cx="404" cy="130" r="6" fill="#8b5cf6" />
            <circle cx="536" cy="186" r="6" fill="#1a7d69" />

            {/* Labels positioned cleanly above/below */}
            <rect x="34" y="198" width="110" height="28" rx="8" fill="#e4f3ff" stroke="#7bc0f7" strokeWidth="1.2" />
            <CLabel x={89} y={210} fill="#145a99" size={8}>1. EXPOSITION</CLabel>
            <CLabel x={89} y={221} fill="#475569" size={6.9} weight={700}>Setting, voice &amp; status quo</CLabel>

            <rect x="116" y="128" width="104" height="28" rx="8" fill="#e6faf3" stroke="#5cc4af" strokeWidth="1.2" />
            <CLabel x={168} y={140} fill="#1a7d69" size={7.8}>2. INCITING INCIDENT</CLabel>
            <CLabel x={168} y={151} fill="#475569" size={6.8} weight={700}>Disrupts equilibrium</CLabel>

            <rect x="148" y="80" width="116" height="28" rx="8" fill="#fef6e4" stroke="#eab308" strokeWidth="1.2" />
            <CLabel x={206} y={92} fill="#92400e" size={7.8}>3. RISING ACTION</CLabel>
            <CLabel x={206} y={103} fill="#475569" size={6.8} weight={700}>Conflict, pacing, irony</CLabel>

            <rect x="256" y="42" width="128" height="24" rx="10" fill="#fdebf0" stroke="#d95378" strokeWidth="1.5" />
            <CLabel x={320} y={57} fill="#b5375d" size={8.4}>4. CLIMAX / PERIPETEIA</CLabel>

            <rect x="424" y="96" width="126" height="28" rx="8" fill="#f3ebff" stroke="#b69df8" strokeWidth="1.2" />
            <CLabel x={487} y={108} fill="#5b21b6" size={7.8}>5. FALLING ACTION</CLabel>
            <CLabel x={487} y={119} fill="#475569" size={6.8} weight={700}>Anagnorisis &amp; fallout</CLabel>

            <rect x="478" y="198" width="128" height="28" rx="8" fill="#e6faf3" stroke="#5cc4af" strokeWidth="1.2" />
            <CLabel x={542} y={210} fill="#1a7d69" size={8}>6. DENOUEMENT</CLabel>
            <CLabel x={542} y={221} fill="#475569" size={6.9} weight={700}>Catharsis / cyclical echo</CLabel>

            {/* Structural craft pill */}
            <rect x="170" y="198" width="286" height="28" rx="10" fill="#ffffff" stroke="#d8b4fe" strokeWidth="1.2" />
            <CLabel x={313} y={210} fill="#6d28d9" size={7.8}>KEY STRUCTURAL DEVICES TO ANALYSE</CLabel>
            <CLabel x={313} y={221} fill="#475569" size={7} weight={700}>In medias res • Foreshadowing • Volta / shift • Contrast • Framing</CLabel>
          </svg>
        );
      case 'language-tense-timeline':
        return (
          <svg viewBox="0 0 640 248" role="img" aria-label="Visual verb tense timeline for French and Spanish from pluperfect through imperfect, preterite or passe compose, present, future, conditional, and subjunctive">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="228" rx="18" fill="#f7fbff" stroke="#d5e5f5" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#145a99" size={11.5}>FRENCH (0520) &amp; SPANISH (0530) — VISUAL VERB TENSE TIMELINE</CLabel>

            {/* Main horizontal timeline */}
            <line x1="36" y1="126" x2="600" y2="126" stroke="#334155" strokeWidth="2.6" markerEnd={`url(#${uid}-dark)`} />
            <circle cx="88" cy="126" r="6" fill="#6d28d9" />
            <circle cx="212" cy="126" r="6" fill="#1d7ac7" />
            <circle cx="348" cy="126" r="7" fill="#229680" />
            <circle cx="484" cy="126" r="6" fill="#d68816" />
            <circle cx="570" cy="126" r="6" fill="#d95378" />

            {/* Pluperfect */}
            <rect x="26" y="48" width="124" height="58" rx="11" fill="#f3ebff" stroke="#8b5cf6" strokeWidth="1.5" />
            <CLabel x={88} y={65} fill="#5b21b6" size={8.4}>PLUPERFECT</CLabel>
            <CLabel x={88} y={80} fill="#334155" size={7.2} weight={700}>FR: j’avais mangé</CLabel>
            <CLabel x={88} y={94} fill="#334155" size={7.2} weight={700}>ES: había comido</CLabel>

            {/* Past: Imperfect vs Completed */}
            <rect x="160" y="44" width="152" height="66" rx="11" fill="#e4f3ff" stroke="#2282d4" strokeWidth="1.6" />
            <CLabel x={236} y={60} fill="#145a99" size={8.4}>PAST NARRATIVE PAIR</CLabel>
            <CLabel x={236} y={74} fill="#1e293b" size={7.1} weight={700}>Completed: Passé Comp. / Preterite</CLabel>
            <CLabel x={236} y={87} fill="#475569" size={7.1} weight={700}>Ongoing: Imparfait / Imperfect</CLabel>
            <CLabel x={236} y={100} fill="#145a99" size={6.9}>“I was walking when it rained”</CLabel>

            {/* Present */}
            <rect x="322" y="48" width="110" height="58" rx="11" fill="#e6faf3" stroke="#229680" strokeWidth="1.8" />
            <CLabel x={377} y={65} fill="#1a7d69" size={8.6}>PRESENT (NOW)</CLabel>
            <CLabel x={377} y={80} fill="#334155" size={7.2} weight={700}>FR: je vais / finis</CLabel>
            <CLabel x={377} y={94} fill="#334155" size={7.2} weight={700}>ES: voy / como</CLabel>

            {/* Future */}
            <rect x="442" y="48" width="168" height="58" rx="11" fill="#fef6e4" stroke="#d68816" strokeWidth="1.5" />
            <CLabel x={526} y={65} fill="#92400e" size={8.4}>NEAR &amp; SIMPLE FUTURE</CLabel>
            <CLabel x={526} y={80} fill="#334155" size={7.2} weight={700}>FR: je vais + inf / j’irai</CLabel>
            <CLabel x={526} y={94} fill="#334155" size={7.2} weight={700}>ES: voy a + inf / iré</CLabel>

            {/* Bottom Grade A* Moods: Conditional & Subjunctive */}
            <rect x="28" y="150" width="280" height="72" rx="12" fill="#fdebf0" stroke="#d95378" strokeWidth="1.5" />
            <CLabel x={168} y={168} fill="#b5375d" size={8.8}>CONDITIONAL (“WOULD”) — HYPOTHETICALS</CLabel>
            <CLabel x={168} y={185} fill="#334155" size={7.5} weight={700}>FR: Si + Imparfait → Conditional (Si j’avais…, j’irais…)</CLabel>
            <CLabel x={168} y={200} fill="#334155" size={7.5} weight={700}>ES: Si + Imp. Subj. → Conditional (Me gustaría visitar…)</CLabel>
            <CLabel x={168} y={214} fill="#b5375d" size={7.1}>Unlocks Top Band Language accuracy in Paper 4 Writing</CLabel>

            <rect x="328" y="150" width="284" height="72" rx="12" fill="#f3ebff" stroke="#8b5cf6" strokeWidth="1.5" />
            <CLabel x={470} y={168} fill="#5b21b6" size={8.8}>SUBJUNCTIVE TRIGGERS (WISH / DOUBT / EMOTION)</CLabel>
            <CLabel x={470} y={185} fill="#334155" size={7.5} weight={700}>FR: il faut que je fasse / bien que ce soit</CLabel>
            <CLabel x={470} y={200} fill="#334155" size={7.5} weight={700}>ES: espero que sea / es importante que cuidemos</CLabel>
            <CLabel x={470} y={214} fill="#5b21b6" size={7.1}>Always pair 3+ time frames + justified opinions</CLabel>
          </svg>
        );
      case 'ethical-philosophical-framework':
        return (
          <svg viewBox="0 0 640 252" role="img" aria-label="Divinity, philosophy of religion, and normative ethics framework">
            <SharedDefs uid={uid} />
            <rect x="10" y="10" width="620" height="232" rx="18" fill="#fdfaff" stroke="#e4d9fa" strokeWidth="1.5" />
            <CLabel x={320} y={30} fill="#5b21b6" size={11.5}>THEOLOGY, PHILOSOPHY OF RELIGION &amp; NORMATIVE ETHICS MAP</CLabel>

            {/* Left Column: Philosophy of Religion & Biblical Exegesis */}
            <rect x="24" y="44" width="288" height="184" rx="14" fill="#ffffff" stroke="#d5e5f5" strokeWidth="1.5" />
            <CLabel x={168} y={62} fill="#145a99" size={9.2}>ARGUMENTS FOR GOD &amp; THEODICY</CLabel>

            <rect x="38" y="72" width="260" height="40" rx="10" fill="#e4f3ff" stroke="#2282d4" strokeWidth="1.4" />
            <CLabel x={168} y={88} fill="#145a99" size={8.3}>A Posteriori: Cosmological &amp; Teleological</CLabel>
            <CLabel x={168} y={102} fill="#475569" size={7.2} weight={700}>Aquinas (First Cause) &amp; Paley (Design) vs Hume / Darwin</CLabel>

            <rect x="38" y="120" width="260" height="40" rx="10" fill="#f3ebff" stroke="#8b5cf6" strokeWidth="1.4" />
            <CLabel x={168} y={136} fill="#5b21b6" size={8.3}>A Priori: Ontological Argument</CLabel>
            <CLabel x={168} y={150} fill="#475569" size={7.2} weight={700}>Anselm (“greatest conceivable”) vs Gaunilo &amp; Kant</CLabel>

            <rect x="38" y="168" width="260" height="48" rx="10" fill="#fdebf0" stroke="#d95378" strokeWidth="1.4" />
            <CLabel x={168} y={184} fill="#b5375d" size={8.3}>Problem of Evil &amp; Theodicies</CLabel>
            <CLabel x={168} y={198} fill="#475569" size={7.2} weight={700}>Mackie’s inconsistent triad vs Augustine (Free Will)</CLabel>
            <CLabel x={168} y={210} fill="#475569" size={7.1} weight={700}>&amp; Hick’s Irenaean Soul-Making Theodicy</CLabel>

            {/* Right Column: Normative Ethical Theories */}
            <rect x="328" y="44" width="288" height="184" rx="14" fill="#ffffff" stroke="#ccebe2" strokeWidth="1.5" />
            <CLabel x={472} y={62} fill="#1a7d69" size={9.2}>NORMATIVE ETHICAL THEORIES</CLabel>

            <rect x="342" y="72" width="124" height="68" rx="10" fill="#e6faf3" stroke="#229680" strokeWidth="1.4" />
            <CLabel x={404} y={90} fill="#1a7d69" size={8.3}>DEONTOLOGICAL</CLabel>
            <CLabel x={404} y={104} fill="#334155" size={7.2} weight={700}>Duty &amp; intrinsic</CLabel>
            <CLabel x={404} y={117} fill="#334155" size={7.2} weight={700}>moral rules</CLabel>
            <CLabel x={404} y={131} fill="#1a7d69" size={7}>Kant • Natural Law</CLabel>

            <rect x="478" y="72" width="124" height="68" rx="10" fill="#fef6e4" stroke="#d68816" strokeWidth="1.4" />
            <CLabel x={540} y={90} fill="#92400e" size={8.3}>TELEOLOGICAL</CLabel>
            <CLabel x={540} y={104} fill="#334155" size={7.2} weight={700}>Judged by end</CLabel>
            <CLabel x={540} y={117} fill="#334155" size={7.2} weight={700}>consequences</CLabel>
            <CLabel x={540} y={131} fill="#92400e" size={7}>Utilitarianism • Agape</CLabel>

            <rect x="342" y="150" width="260" height="66" rx="10" fill="#e4f3ff" stroke="#2282d4" strokeWidth="1.4" />
            <CLabel x={472} y={168} fill="#145a99" size={7.7}>BIBLICAL EXEGESIS &amp; CRITICAL EVALUATION (AO1 / AO2)</CLabel>
            <CLabel x={472} y={185} fill="#334155" size={7.4} weight={700}>Textual context (Sitz im Leben) + Redaction Criticism</CLabel>
            <CLabel x={472} y={200} fill="#475569" size={7.2} weight={700}>Compare scholars, weigh counter-arguments &amp; reach verdict</CLabel>
          </svg>
        );
    }
  };

  return (
    <div className={`cognito-diagram-stage${compact ? ' cognito-diagram-stage--compact' : ''}`}>
      {renderSvg()}
    </div>
  );
};
