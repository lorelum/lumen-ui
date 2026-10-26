import { Pagination } from "@lorelum/lumen-ui/components/pagination";

const sizes = [
  { value: "sm", label: "Small" },
  { value: "default", label: "Default" },
  { value: "lg", label: "Large" },
] as const;

export default function PaginationSizes() {
  return (
    <div className="grid gap-4">
      {sizes.map(({ value, label }) => (
        <div key={value} className="flex items-center gap-4">
          <span className="w-16 text-sm">{label}</span>
          <Pagination aria-label={`${label} 分页`} pageCount={5} defaultPage={3} size={value} />
        </div>
      ))}
    </div>
  );
}
