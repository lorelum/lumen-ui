import { Pagination } from "@lorelum/lumen-ui/components/pagination";

const colors = [
  { value: "default", label: "Default" },
  { value: "primary", label: "Primary" },
  { value: "danger", label: "Danger" },
  { value: "#8b5cf6", label: "Custom" },
];

export default function PaginationColors() {
  return (
    <div className="grid gap-4">
      {colors.map(({ value, label }) => (
        <div key={value} className="flex items-center gap-4">
          <span className="w-16 text-sm">{label}</span>
          <Pagination
            aria-label={`${label} 颜色分页`}
            pageCount={5}
            defaultPage={3}
            color={value}
          />
        </div>
      ))}
    </div>
  );
}
