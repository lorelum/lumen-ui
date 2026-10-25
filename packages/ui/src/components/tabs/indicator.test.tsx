import { describe, expect, test } from "bun:test";
import { Fragment } from "react";
import { TabsIndicator, hasTabsIndicator } from "./indicator";

describe("Indicator slot 选择", () => {
  test("没有显式 slot 时才补默认项", () => {
    expect(hasTabsIndicator([<button key="tab">Tab</button>, false, null])).toBe(false);
    expect(
      hasTabsIndicator([<button key="tab">Tab</button>, <TabsIndicator key="indicator" />]),
    ).toBe(true);
  });
  test("Fragment 与 render 自定义根仍识别为同一个 slot", () => {
    expect(
      hasTabsIndicator(
        <Fragment>
          <Fragment>
            <TabsIndicator render={<span data-custom="" />} />
          </Fragment>
        </Fragment>,
      ),
    ).toBe(true);
  });
});
