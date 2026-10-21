import { Button } from "@lorelum/lumen-ui/components/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
} from "@lorelum/lumen-ui/components/dropdown-menu";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="flex flex-wrap gap-4">
      {lumenPresets.map((preset) => (
        <DropdownMenu key={preset.id}>
          <DropdownMenuTrigger render={<Button material={preset.id} />}>
            {preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}
          </DropdownMenuTrigger>
          <DropdownMenuContent material={preset.id}>
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(preset.id)}>
                复制材质名称
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </div>
  );
}
