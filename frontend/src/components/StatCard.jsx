export default function StatCard({ title, value, subtitle, color }) {
  return (
    <div className="card">
      <div className={`icon ${color}`}></div>
      <div>
        <h4>{title}</h4>
        <h2>{value}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}