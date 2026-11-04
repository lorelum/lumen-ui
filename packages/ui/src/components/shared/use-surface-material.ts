import { useMaterial, type MaterialInput, type UseMaterialOptions } from "../../themes";

/** 组件真实表面共用清晰轮廓与无暗色渐变的材质绘制。 */
export function useSurfaceMaterial(
  material?: MaterialInput,
  options?: Omit<UseMaterialOptions, "surface">,
) {
  return useMaterial(material, { ...options, surface: "control" });
}
