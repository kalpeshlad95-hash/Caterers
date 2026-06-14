interface PriceFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export default function PriceFilter({
  value,
  onChange,
}: PriceFilterProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border border-gray-300 rounded-lg px-4 py-2 bg-white"
    >
      <option value="">All Prices</option>
      <option value="500">Below ₹500</option>
      <option value="1000">₹500 - ₹1000</option>
      <option value="1500">Above ₹1000</option>
    </select>
  );
}