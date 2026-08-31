function MarqueeTrack({ items, alt = false }) {
  return (
    <div className={`marquee-track${alt ? " alt" : ""}`} data-reveal>
      {items.map((item, i) => (
        <span key={i} className="marquee-item">
          {item}
        </span>
      ))}
      {items.map((item, i) => (
        <span key={`dup-${i}`} className="marquee-item" aria-hidden="true">
          {item}
        </span>
      ))}
    </div>
  );
}

export function MarqueeSection({ label, rows, fade = true, ariaLabel = "Technologies we work with" }) {
  return (
    <section className="marquee" aria-label={ariaLabel}>
      {label && <p className="marquee-label">{label}</p>}
      {rows.map((row, i) => (
        <MarqueeTrack key={i} items={row} alt={i > 0} />
      ))}
      {fade && <div className="marquee-fade" aria-hidden="true"></div>}
    </section>
  );
}