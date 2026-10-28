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

test("preview provides a keyboard accessible trigger without changing the plain image", () => {
  const plain = renderToStaticMarkup(<Image src="cover.png" alt="Cover" />);
  expect(plain).not.toContain("<button");
  const preview = renderToStaticMarkup(
    <Image.Preview src="original.png" alt="Cover" disabled>
      <Image src="cover.png" alt="Cover thumbnail" />
    </Image.Preview>,
  );
  expect(preview).toContain('aria-label="放大：Cover"');
  expect(preview).toContain('aria-haspopup="dialog"');
  expect(preview).toContain('aria-expanded="false"');
  expect(preview).toContain('disabled=""');
  expect(preview.match(/<button\b/g)).toHaveLength(1);
});

test("controlled preview does not add another button around an existing attachment trigger", () => {
  const preview = renderToStaticMarkup(
    <Image.Preview src="original.png" alt="Cover" open={false} onOpenChange={() => {}} />,
  );
  expect(preview).not.toContain("<button");
});
