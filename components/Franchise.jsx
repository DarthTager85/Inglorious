export default function Franchise({ f }) {
  if (!f) return <span>Unknown</span>;
  return (
    <span>
      {f.icon ? <img src={f.icon} alt="" className="franchise-logo" /> : null}
      {f.name}
    </span>
  );
}
