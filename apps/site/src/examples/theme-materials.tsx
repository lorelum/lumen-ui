import { cn } from "cn";
import { defineTheme, LumenProvider, useMaterial } from "@lorelum/lumen-ui/themes";

declare module "@lorelum/lumen-ui/themes" {
  interface MaterialRegistry {
    frosted: true;
  }
}

const theme = defineTheme({
  materials: {
    frosted: {
      extends: "balanced",
      blur: 20,
      edgeSoftness: 5,
      dark: { tint: "#666666" },
    },
  },
});

function Surface() {
  const material = useMaterial("frosted", { interactive: false });
  return (
    <section {...material} className={cn(material.className, "rounded-2xl px-10 py-6")}>
      自定义材质
    </section>
  );
}

export default function CustomMaterial() {
  return (
    <LumenProvider theme={theme}>
      <Surface />
    </LumenProvider>
  );
}
