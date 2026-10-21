import { Empty, EmptyHeader, EmptyTitle } from "@lorelum/lumen-ui/components/empty";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {lumenPresets.map((preset) => (
        <Empty key={preset.id} material={preset.id}>
          <EmptyHeader>
            <EmptyTitle>{preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}</EmptyTitle>
          </EmptyHeader>
        </Empty>
      ))}
    </div>
  );
}
