import { Tabs } from "@lorelum/lumen-ui/components/tabs";
export default function Materials() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      <Tabs defaultValue="balanced">
        <Tabs.List material="clear" aria-label="独立材质">
          <Tabs.Trigger value="balanced">Balanced</Tabs.Trigger>
          <Tabs.Trigger value="details">Details</Tabs.Trigger>
          <Tabs.Indicator material="balanced" />
        </Tabs.List>
      </Tabs>
      <Tabs defaultValue="smoked">
        <Tabs.List variant="line" aria-label="下划线材质">
          <Tabs.Trigger value="smoked">Smoked</Tabs.Trigger>
          <Tabs.Trigger value="details">Details</Tabs.Trigger>
          <Tabs.Indicator material="smoked" />
        </Tabs.List>
      </Tabs>
    </div>
  );
}
