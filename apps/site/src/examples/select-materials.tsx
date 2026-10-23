import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@lorelum/lumen-ui/components/select";

export default function Materials() {
  return (
    <Select
      defaultValue="lumen-ui"
      items={[
        { value: "lumen-ui", label: "LumenUI" },
        { value: "console", label: "Console" },
      ]}
    >
      <SelectTrigger material="clear" aria-label="项目">
        <SelectValue />
      </SelectTrigger>
      <SelectContent material="panel" alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectItem value="lumen-ui">LumenUI</SelectItem>
          <SelectItem value="console">Console</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
