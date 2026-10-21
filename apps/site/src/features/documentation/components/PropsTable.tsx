import { componentProps, type ComponentName } from "../model/props";
import { cn } from "cn";

export function PropsTable({ name }: { name: ComponentName }) {
  return (
    <div className="not-prose my-6 w-full overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-left text-xs leading-[1.7]">
        <caption className="sr-only">{name} 参数</caption>
        <thead className="bg-muted">
          <tr>
            <th
              className="min-w-[135px] border-b border-border px-3.5 py-3 align-top font-medium"
              scope="col"
            >
              参数
            </th>
            <th className="border-b border-border px-3.5 py-3 align-top font-medium" scope="col">
              类型
            </th>
            <th
              className="min-w-[110px] border-b border-border px-3.5 py-3 align-top font-medium whitespace-nowrap"
              scope="col"
            >
              默认值
            </th>
            <th
              className="min-w-[220px] border-b border-border px-3.5 py-3 align-top font-medium"
              scope="col"
            >
              说明
            </th>
          </tr>
        </thead>
        <tbody>
          {componentProps[name].map((row, index, rows) => {
            const borderClass = cn(index < rows.length - 1 && "border-b border-border");
            return (
              <tr key={row.name}>
                <th
                  className={cn("min-w-[135px] px-3.5 py-3 align-top font-medium", borderClass)}
                  scope="row"
                >
                  <code className="text-[11px] [overflow-wrap:anywhere]">{row.name}</code>
                </th>
                <td
                  className={cn("min-w-[160px] max-w-[300px] px-3.5 py-3 align-top", borderClass)}
                >
                  <code className="text-[11px] [overflow-wrap:anywhere]">{row.type}</code>
                </td>
                <td
                  className={cn(
                    "min-w-[110px] px-3.5 py-3 align-top whitespace-nowrap",
                    borderClass,
                  )}
                >
                  <code className="text-[11px] [overflow-wrap:anywhere]">{row.defaultValue}</code>
                </td>
                <td className={cn("min-w-[220px] px-3.5 py-3 align-top", borderClass)}>
                  {row.description}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
