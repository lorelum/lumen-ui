import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Checkbox } from "../checkbox";

test("半选使用横线与强调材质，状态和输入语义仍由 Base UI 提供", () => {
  const html = renderToStaticMarkup(<Checkbox indeterminate aria-label="选择全部" />);
  expect(html).toContain('aria-checked="mixed"');
  expect(html).toContain('data-mark="mixed"');
  expect(html).not.toContain('data-mark="check"');
  expect(html).toContain("--lumen-tint:var(--primary)");
});

test("自定义表面保留状态回调、样式和显式染色，Flat 关闭阴影", () => {
  const html = renderToStaticMarkup(
    <Checkbox
      defaultChecked
      variant="flat"
      color="success"
      material={{ preset: "balanced", tint: "var(--custom)" }}
      className={(state) => (state.checked ? "selected" : "unselected")}
      style={(state) => ({ opacity: state.checked ? 0.8 : 1 })}
      render={(props, state) => <span {...props} data-custom-checked={state.checked} />}
    />,
  );
  expect(html).toContain('data-custom-checked="true"');
  expect(html).toContain("--lumen-tint:var(--custom)");
  expect(html).toContain("opacity:0.8");
  expect(html).toContain('data-material-shadow="none"');
  expect(html).toContain("selected");
});

test("CheckboxGroup 的禁用状态传到真实表面和材质交互", () => {
  const html = renderToStaticMarkup(
    <Checkbox.Group disabled>
      <Checkbox value="updates" />
    </Checkbox.Group>,
  );
  expect(html).toContain('aria-disabled="true"');
  expect(html).not.toContain('data-material-interactive=""');
});

test("Solid Success 使用固定白色符号，未选中错误状态使用淡红玻璃", () => {
  const success = renderToStaticMarkup(<Checkbox defaultChecked color="success" />);
  expect(success).toContain("color:var(--control-checked-foreground)");
  const danger = renderToStaticMarkup(<Checkbox defaultChecked color="danger" />);
  expect(danger).toContain("color:var(--destructive-foreground)");
  const custom = renderToStaticMarkup(<Checkbox defaultChecked color="#18181b" />);
  expect(custom).toContain("color:#ffffff");
  const invalid = renderToStaticMarkup(<Checkbox aria-invalid />);
  expect(invalid).toContain('aria-checked="false"');
  expect(invalid).toContain(
    "--lumen-tint:oklch(from var(--destructive) var(--control-glass-lightness)",
  );
  expect(invalid).not.toContain("color:var(--control-checked-foreground)");
});
