import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { appearanceTheme, defaultAppearance, LumenProvider, useLumenTheme } from "./themes";
import { Avatar } from "./components/avatar";

function PointerValue({ id }: { id: string }) {
  const { pointer } = useLumenTheme();
  return <output id={id}>{String(pointer)}</output>;
}

test("pointer defaults to enabled without a provider", () => {
  expect(renderToStaticMarkup(<PointerValue id="default" />)).toContain(
    '<output id="default">true</output>',
  );
});

test("nested providers inherit pointer and can override their own scope", () => {
  const html = renderToStaticMarkup(
    <LumenProvider pointer={false}>
      <PointerValue id="outer" />
      <LumenProvider mode="dark">
        <PointerValue id="inherited" />
      </LumenProvider>
      <LumenProvider pointer>
        <PointerValue id="enabled" />
      </LumenProvider>
      <PointerValue id="sibling" />
    </LumenProvider>,
  );
  expect(html).toContain('<output id="outer">false</output>');
  expect(html).toContain('<output id="inherited">false</output>');
  expect(html).toContain('<output id="enabled">true</output>');
  expect(html).toContain('<output id="sibling">false</output>');
  expect(html).toContain("--lumen-action-cursor:default");
  expect(html).toContain("--lumen-action-cursor:pointer");
});

test("nested providers preserve scheme polarity, allow switching back to blue, and let child default variables override parent mode variables", () => {
  const obsidian = appearanceTheme({ ...defaultAppearance, color: "obsidian", mode: "dark" });
  const blue = appearanceTheme({ ...defaultAppearance, color: "blue", mode: "light" });
  const html = renderToStaticMarkup(
    <LumenProvider mode="dark" theme={obsidian}>
      <LumenProvider mode="light" data-scope="forced-light">
        <LumenProvider mode="light" theme={blue} data-scope="nested-blue" />
        <LumenProvider
          data-scope="custom-brand"
          theme={{ variables: { default: { "--brand": "#10b981" } } }}
        >
          <Avatar color="primary">
            <Avatar.Artwork paused />
          </Avatar>
        </LumenProvider>
      </LumenProvider>
    </LumenProvider>,
  );
  expect(html).toContain('data-scope="forced-light"');
  expect(html).toContain("--brand:#18181b");
  expect(html).toContain('data-scope="nested-blue"');
  expect(html).toContain("--brand:#2296f8");
  expect(html).toContain('data-scope="custom-brand"');
  expect(html).toContain("--brand:#10b981");
  expect(html).toContain("oklch(from var(--avatar-artwork-tint)");
  expect(html).not.toContain("#d7bfff");
});
