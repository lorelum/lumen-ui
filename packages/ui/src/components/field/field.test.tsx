import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Field, FieldError, FieldLabel } from "../field";
import { Input } from "../input";

test("字段禁用状态传给真实控件与标签", () => {
  const html = renderToStaticMarkup(
    <Field disabled>
      <FieldLabel>名称</FieldLabel>
      <Input />
    </Field>,
  );
  expect(html).toMatch(/<input[^>]*disabled=""/);
  expect(html).toMatch(/<label[^>]*data-disabled=""/);
});

test("错误消息保留显式 null，不退回自动或外部消息", () => {
  const html = renderToStaticMarkup(
    <Field invalid>
      <FieldError match errors={[{ message: "错误内容" }]}>
        {null}
      </FieldError>
    </Field>,
  );
  expect(html).not.toContain("错误内容");
});
