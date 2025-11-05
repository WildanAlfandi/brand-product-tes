interface PriceFilterProps {
  value: string
  onChange: (value: string) => void
}

export const PriceFilter: React.FC<PriceFilterProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="price-filter">
      <label htmlFor="price-filter" className="filter-label">
        💰 Sort by Price:
      </label>
      <select
        id="price-filter"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="filter-select"
      >
        <option value="">All Prices</option>
        <option value="low-high">Price: Low to High</option>
        <option value="high-low">Price: High to Low</option>
        <option value="under-1m">Under Rp 1.000.000</option>
        <option value="1m-2m">Rp 1.000.000 - Rp 2.000.000</option>
        <option value="above-2m">Above Rp 2.000.000</option>
      </select>
    </div>
  )
}
