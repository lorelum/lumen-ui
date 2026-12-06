import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import {
  appearanceTheme,
  defaultAppearance,
  defineTheme,
  LumenProvider,
  useLumenTheme,
  type MaterialName,
} from "./themes";
import { Avatar } from "./components/avatar";
import { Button } from "./components/button";
import { Card } from "./components/card";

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

function MaterialModeValue({ id }: { id: string }) {
  const { materialMode } = useLumenTheme();
  return <output id={id}>{materialMode}</output>;
}

test("LumenProvider materialMode inherits across nested scopes, supports flat degradation and per-component material='flat'", () => {
  const html = renderToStaticMarkup(
    <LumenProvider materialMode="flat">
      <MaterialModeValue id="outer" />
      <Card data-testid="flat-card">Flat Card</Card>
      <Button variant="solid" color="primary" data-testid="accent-btn">
        Primary
      </Button>
      <Button variant="glass" color="default" data-testid="glass-btn">
        Glass
      </Button>
      <LumenProvider materialMode="reduced">
        <MaterialModeValue id="reduced" />
        <Card material="panel" data-testid="reduced-panel">
          Reduced Panel
        </Card>
      </LumenProvider>
      <LumenProvider
        materialMode="optical"
        theme={defineTheme({
          materials: { solidCard: { extends: "flat", tint: "var(--card)" } },
        })}
      >
        <MaterialModeValue id="optical" />
        <Card material="flat" data-testid="explicit-flat-card">
          Explicit Flat
        </Card>
        <Card material={"solidCard" as MaterialName} data-testid="extended-flat-card">
          Extended Flat
        </Card>
      </LumenProvider>
    </LumenProvider>,
  );
  expect(html).toContain('<output id="outer">flat</output>');
  expect(html).toContain('<output id="reduced">reduced</output>');
  expect(html).toContain('<output id="optical">optical</output>');
  expect(html).toContain('data-material-mode="flat"');
  expect(html).toContain('data-material-mode="reduced"');
  expect(html).toContain('data-material-mode="optical"');
  // Flat card gets outline and zero highlight; accent solid primary button does NOT get a neutral gray outline
  expect(html).toMatch(
    /data-testid="flat-card"[^>]*data-material-outline=""|data-material-outline=""[^>]*data-testid="flat-card"/,
  );
  expect(html).not.toMatch(
    /data-testid="accent-btn"[^>]*data-material-outline=""|data-material-outline=""[^>]*data-testid="accent-btn"/,
  );
  expect(html).toMatch(
    /data-testid="glass-btn"[^>]*data-material-outline=""|data-material-outline=""[^>]*data-testid="glass-btn"/,
  );
  // Explicit material="flat" inside optical scope gets flat outline without blur
  expect(html).toMatch(
    /data-testid="explicit-flat-card"[^>]*data-material-outline=""|data-material-outline=""[^>]*data-testid="explicit-flat-card"/,
  );
  expect(html).toMatch(
    /data-testid="extended-flat-card"[^>]*data-material-outline=""|data-material-outline=""[^>]*data-testid="extended-flat-card"/,
  );
  // Reduced mode kills backdrop-filter on explicit panel
  expect(html).toMatch(
    /data-testid="reduced-panel"[^>]*--lumen-backdrop-filter:none|--lumen-backdrop-filter:none[^>]*data-testid="reduced-panel"/,
  );
});
