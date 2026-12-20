export function CurrencyBadge({ value }: { value: number }) {
  return (
    <div className="currency-badge" title="Попукойны">
      <span className="coin" aria-hidden />
      <span>{value}</span>
    </div>
  );
}

