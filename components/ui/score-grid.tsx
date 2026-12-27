type ScoreItem = {
  label: string;
  value: string | number;
};

type ScoreGridProps = {
  items: readonly ScoreItem[];
};

export function ScoreGrid({ items }: ScoreGridProps) {
  return (
    <div className="score-grid">
      {items.map((item) => (
        <div key={item.label} className="score-chip">
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
