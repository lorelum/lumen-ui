import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@lorelum/lumen-ui/components/table";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {lumenPresets.map((preset) => (
        <Table key={preset.id} material={preset.id}>
          <TableHeader>
            <TableRow>
              <TableHead>{preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>内容</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ))}
    </div>
  );
}
