import { Alert } from "@lorelum/lumen-ui/components/alert";

export default function AlertVariants() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      {(["panel", "soft", "glass", "solid"] as const).map((variant) => (
        <Alert key={variant} variant={variant} color="primary">
          <Alert.Icon />
          <Alert.Content>
            <Alert.Title>{variant[0].toUpperCase() + variant.slice(1)}</Alert.Title>
            <Alert.Description>有新的编辑器版本，可以在保存草稿后更新。</Alert.Description>
          </Alert.Content>
        </Alert>
      ))}
    </div>
  );
}
