import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { LumenProvider, useLumenTheme } from "./themes";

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
