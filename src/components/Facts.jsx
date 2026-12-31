// A list of label and value pairs.
const Facts = ({ items, className = '', ...props }) => (
  <dl className={`facts ${className}`.trim()} {...props}>
    {items.map(([label, value]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

export default Facts;
