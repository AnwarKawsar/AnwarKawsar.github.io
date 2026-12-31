import SectionHeading from '../components/SectionHeading'

export default function ResearchSection({
  ratio,
  onRatioChange,
}: {
  ratio: number
  onRatioChange: (ratio: number) => void
}) {
  const bromide = ratio
  const iodine = 3 - ratio
  const occupiedSites = Math.round(ratio * 2)
  const aSites = [
    { x: 54, y: 52 }, { x: 246, y: 52 }, { x: 54, y: 244 }, { x: 246, y: 244 },
  ]
  const xSites = [
    { x: 150, y: 52 }, { x: 246, y: 148 }, { x: 150, y: 244 },
    { x: 54, y: 148 }, { x: 102, y: 100 }, { x: 198, y: 196 },
  ]

  return (
    <section className="page-section research-section" id="research">
      <SectionHeading index="02" eyebrow="RESEARCH / MATERIALS" title="Change one site. Ask what shifts." note="A composition is a question you can turn." />
      <div className="research-layout surface-card">
        <div className="research-copy">
          <div className="research-tag"><span className="status-dot" /> THESIS DIRECTION / HALIDE SUBSTITUTION</div>
          <h3>InGeI<sub>(3−x)</sub>Br<sub>x</sub></h3>
          <p>
            A live composition sketch for bromide substitution in an iodide perovskite. The ratio is a visual
            instrument—not a claim about a measured band gap or predicted property.
          </p>
          <div className="formula-readout">
            <div><span>INDIUM</span><strong>In</strong><small>A-SITE / 01</small></div>
            <div><span>GERMANIUM</span><strong>Ge</strong><small>B-SITE / 01</small></div>
            <div className="formula-halide"><span>HALIDE MIX</span><strong>I <i>{iodine.toFixed(1)}</i><br />Br <i>{bromide.toFixed(1)}</i></strong><small>X-SITE / 03</small></div>
          </div>
          <div className="research-secondary">
            <span className="eyebrow">ALSO IN THE NOTEBOOK</span>
            <span>Layered compound <b>Sr₃AsI₃</b></span>
          </div>
        </div>

        <div className="composition-panel" id="lab">
          <div className="panel-title">
            <span className="eyebrow">COMPOSITION CONTROL / x</span>
            <span className="live-badge"><i /> LIVE</span>
          </div>
          <svg className="composition-svg" viewBox="0 0 300 300" role="img" aria-label={`Schematic perovskite lattice with ${bromide.toFixed(1)} bromine and ${iodine.toFixed(1)} iodine ratio`}>
            <defs>
              <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
                <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#252930" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="300" height="300" fill="url(#grid)" />
            <path className="lattice-bond" d="M54 52H246V244H54zM54 52l96 96 96-96M54 244l96-96 96 96M150 18v260M54 148h192" />
            <circle className="lattice-center" cx="150" cy="148" r="18" />
            <text className="lattice-symbol" x="150" y="152" textAnchor="middle">Ge</text>
            {aSites.map((site) => (
              <g key={`a-${site.x}-${site.y}`}>
                <circle className="lattice-site lattice-a" cx={site.x} cy={site.y} r="10" />
                <text className="lattice-site-label" x={site.x} y={site.y + 3} textAnchor="middle">In</text>
              </g>
            ))}
            {xSites.map((site, index) => (
              <g key={`${site.x}-${site.y}`}>
                <circle
                  className={index < occupiedSites ? 'lattice-site is-bromide' : 'lattice-site'}
                  cx={site.x}
                  cy={site.y}
                  r="11"
                />
                <text className="lattice-site-label" x={site.x} y={site.y + 3} textAnchor="middle">
                  {index < occupiedSites ? 'Br' : 'I'}
                </text>
              </g>
            ))}
          </svg>
          <div className="ratio-control">
            <div className="ratio-heading"><label htmlFor="ratio-slider">Bromine fraction</label><strong>x = {ratio.toFixed(1)}</strong></div>
            <input
              id="ratio-slider"
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={ratio}
              aria-valuetext={`x equals ${ratio.toFixed(1)} bromine atoms per formula unit`}
              onChange={(event) => onRatioChange(Number(event.target.value))}
            />
            <div className="range-labels"><span>0 / I₃</span><span>1.5 / MIXED</span><span>3 / Br₃</span></div>
          </div>
          <div className="telemetry-readings">
            <div><span>Br OCCUPANCY</span><strong>{(ratio / 3 * 100).toFixed(0)}<small>%</small></strong></div>
            <div><span>I OCCUPANCY</span><strong>{(iodine / 3 * 100).toFixed(0)}<small>%</small></strong></div>
            <div><span>MODEL STATUS</span><strong className="telemetry-neutral">SCHEMATIC</strong></div>
          </div>
          <p className="research-caveat">Illustrative site occupancy only · no property data implied</p>
        </div>
      </div>
      <div className="research-footnote">
        <span>FIELD NOTE / 02A</span>
        <span>STRUCTURE → COMPUTATION → QUESTIONS</span>
        <span>GSTU / EEE</span>
      </div>
    </section>
  )
}
