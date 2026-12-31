const SectionHead = ({ eyebrow, title, children }) => (
  <header className="section-head">
    <p className="eyebrow" data-reveal>{eyebrow}</p>
    <h2 className="section-title" data-reveal style={{ '--d': '80ms' }}>{title}</h2>
    {children}
  </header>
);

export default SectionHead;
