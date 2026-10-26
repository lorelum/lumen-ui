import { writeFile } from "node:fs/promises";
import { renderToStaticMarkup } from "react-dom/server";
import { Avatar } from "../../../packages/ui/src/components/avatar";

// 图片加载示例与动态组件共用绘制源，导出静止的 SVG 用于 AvatarImage。
await writeFile(
  new URL("../public/images/avatar-demo.svg", import.meta.url),
  renderToStaticMarkup(<Avatar.Artwork paused />) + "\n",
);
