import { describe, expect, test } from "bun:test";
import type { ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import { derivePresentation, derivePresentations } from "./presentation";

const call: ToolCallData = { id: "1", toolName: "HostTool", status: "completed" };
const patch = `diff --git a/src/one.ts b/src/one.ts
--- a/src/one.ts
+++ b/src/one.ts
@@ -1,2 +1,3 @@
 context
-old
+new
+another
diff --git a/src/two.ts b/src/two.ts
--- a/src/two.ts
+++ b/src/two.ts
@@ -1 +1 @@
-before
+after
`;

describe("tool preset presentation", () => {
  test("counts changes from every file without counting context or file headers", () => {
    const result = derivePresentation(call, { kind: "edit", source: { kind: "patch", patch } });
    expect(result.paths).toEqual(["src/one.ts", "src/two.ts"]);
    expect(result.metadata.target).toBe("one.ts 及其他 1 个文件");
    expect(result.edit).toMatchObject({ valid: true, additions: 3, deletions: 2 });
    if (result.edit?.valid) expect(result.edit.files).toHaveLength(2);
  });

  test("before and after files use real hunks, including unchanged files", () => {
    const result = derivePresentation(call, {
      kind: "edit",
      source: {
        kind: "files",
        files: [
          { path: "one.ts", before: "context\nold\n", after: "context\nnew\nmore\n" },
          { path: "same.ts", before: "same\n", after: "same\n" },
        ],
      },
    });
    expect(result.edit).toMatchObject({ valid: true, additions: 2, deletions: 1 });
  });

  test("a rename can have zero changed lines", () => {
    const result = derivePresentation(call, {
      kind: "edit",
      source: {
        kind: "patch",
        patch:
          "diff --git a/old.ts b/new.ts\nsimilarity index 100%\nrename from old.ts\nrename to new.ts\n",
      },
    });
    expect(result.edit).toMatchObject({ valid: true, additions: 0, deletions: 0 });
    expect(result.paths).toEqual(["new.ts"]);
  });

  test("mode-only patches retain valid zero-change statistics", () => {
    const result = derivePresentation(call, {
      kind: "edit",
      source: {
        kind: "patch",
        patch: "diff --git a/x.ts b/x.ts\nold mode 100644\nnew mode 100755\n",
      },
    });
    expect(result.edit).toMatchObject({ valid: true, additions: 0, deletions: 0 });
  });

  test("invalid and truncated patches preserve raw text without false statistics", () => {
    for (const raw of [
      "not a patch",
      "diff --git a/x.ts b/x.ts\n--- a/x.ts\n+++ b/x.ts\n",
      "",
      "--- a/x.ts\n+++ b/x.ts\n@@ -1,2 +1,2 @@\n-old\n+new\n",
    ]) {
      const result = derivePresentation(call, {
        kind: "edit",
        source: { kind: "patch", patch: raw },
      });
      expect(result.edit).toEqual({ valid: false, patch: raw });
      expect(result.metadata.hasDetails).toBe(true);
    }
  });

  test("missing results do not open empty details, while empty results do", () => {
    expect(derivePresentation(call, undefined).metadata.hasDetails).toBe(false);
    expect(
      derivePresentation(call, { kind: "read", path: "dir/file.ts" }).metadata.hasDetails,
    ).toBe(false);
    expect(
      derivePresentation(call, { kind: "read", path: "dir/file.ts", content: "" }).metadata
        .hasDetails,
    ).toBe(true);
    expect(derivePresentation(call, { kind: "command", command: "pwd" }).metadata.hasDetails).toBe(
      false,
    );
    expect(
      derivePresentation(call, { kind: "command", command: "pwd", output: "" }).metadata.hasDetails,
    ).toBe(true);
    expect(
      derivePresentation(call, { kind: "command", command: "pwd", exitCode: 0 }).metadata
        .hasDetails,
    ).toBe(true);
  });

  test("explicit metadata overrides preset defaults and command count is never inferred", () => {
    const metadata = {
      target: "host target",
      hasDetails: false,
      activity: { kind: "search" as const, count: 4 },
    };
    expect(
      derivePresentation(
        { ...call, metadata },
        { kind: "read", path: "dir/file.ts", content: "text" },
      ).metadata,
    ).toMatchObject(metadata);
    expect(
      derivePresentation(call, { kind: "command", command: "find ." }).metadata.activity,
    ).toEqual({ kind: "command", count: undefined });
    expect(derivePresentation(call, { kind: "custom", header: "Header" }).metadata.hasDetails).toBe(
      false,
    );
    expect(
      derivePresentation(call, {
        kind: "custom",
        details: "Result",
        metadata: { target: "custom" },
      }).metadata,
    ).toMatchObject({ hasDetails: true, target: "custom" });
  });

  test("adapts only the latest snapshot once and preserves the caller's subtype", () => {
    const calls = [
      { ...call, payload: "old" },
      { ...call, payload: "new" },
    ];
    const adapted: string[] = [];
    const result = derivePresentations(calls, (snapshot) => {
      adapted.push(snapshot.payload);
      return { kind: "read", path: "src/file.ts", content: snapshot.payload };
    });
    expect(adapted).toEqual(["new"]);
    expect(result.size).toBe(1);
    expect(result.get(call.id)?.preset).toMatchObject({ content: "new" });
  });
});
