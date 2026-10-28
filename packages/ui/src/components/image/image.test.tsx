import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Image } from "../image";

test("failed images cannot paint native error content beside a custom placeholder", () => {
  const html = renderToStaticMarkup(
    <Image
      alt="Cover"
      fallback={<span>Unavailable</span>}
      style={{ visibility: "visible", opacity: 1 }}
    />,
  );
  const image = html.match(/<img\b[^>]*>/)?.[0];
  expect(image).toMatch(/style="[^"]*visibility:hidden/);
  expect(image).toContain('aria-hidden="true"');
  expect(html).toContain('aria-label="Cover：图片加载失败"');
  expect(html).toContain("Unavailable");
});

test("loading without visible placeholder content still hides the image and names the loading state", () => {
  const html = renderToStaticMarkup(<Image src="cover.png" alt="Cover" loadingFallback={null} />);
  const image = html.match(/<img\b[^>]*>/)?.[0];
  expect(image).toMatch(/style="[^"]*visibility:hidden/);
  expect(image).toContain('aria-hidden="true"');
  expect(html).toContain('aria-label="Cover：图片加载中"');
  expect(html).not.toContain('data-slot="skeleton"');
});
