import { stats } from '../data/site';

/** 「走进梨园」页的数字条（原站 .stats）。 */
export default function StatBand() {
  return (
    <div className="stats">
      {stats.map((stat) => (
        <div key={stat.value}>
          <strong>{stat.value}</strong>
          {stat.label}
        </div>
      ))}
    </div>
  );
}
