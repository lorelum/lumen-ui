import { Image } from "@lorelum/lumen-ui/components/image";

export default function ImageMaterials() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      <Image alt="Panel 占位" width={280} height={200} fallback={<span>Panel</span>} />
      <Image
        alt="Clear 占位"
        width={280}
        height={200}
        material="clear"
        fallback={<span>Clear</span>}
      />
    </div>
  );
}
