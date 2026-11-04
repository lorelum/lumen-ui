import { describe, expect, test } from "bun:test";
import { filterModel, groupModels, type ModelSelectorModel } from "./model";

const cloud: ModelSelectorModel = {
  id: "team/reason",
  name: "Reason",
  modelId: "reason-v2",
  provider: { id: "team", name: "Workspace Cloud" },
  keywords: ["analysis"],
};
const local: ModelSelectorModel = {
  ...cloud,
  id: "local/reason",
  provider: { id: "local", name: "Local Runner" },
};
describe("model catalog presentation", () => {
  test("matches provider, route, model id and all query words", () => {
    expect(filterModel(cloud, "CLOUD reason-V2")).toBe(true);
    expect(filterModel(cloud, "team/reason")).toBe(true);
    expect(filterModel(cloud, "analysis local")).toBe(false);
    expect(filterModel(local, "LOCAL reason")).toBe(true);
  });
  test("groups by provider identity without merging same-name model routes", () => {
    const second = { ...cloud, id: "team/fast", name: "Fast" };
    const groups = groupModels([cloud, local, second]);
    expect(groups.map((group) => group.provider.id)).toEqual(["team", "local"]);
    expect(groups[0].items.map((model) => model.id)).toEqual(["team/reason", "team/fast"]);
    expect(groups[1].items[0]).toBe(local);
  });
});
