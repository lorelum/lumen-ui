import { describe, expect, test } from "bun:test";
import { imageRequest, imageResult } from "./loading";

describe("Image resource lifecycle", () => {
  test("only the explicit backup is used after failure and cannot loop", () => {
    const input = {
      src: "cover.png",
      srcSet: "cover@2x.png 2x",
      sizes: "100vw",
      fallbackSrc: "backup.png",
    };
    const primary = imageRequest(input);
    const backup = imageRequest(input, imageResult(primary, false));
    expect(backup).toMatchObject({
      displayedSrc: "backup.png",
      srcSet: undefined,
      sizes: undefined,
      status: "loading",
      canFallback: false,
    });
    expect(imageRequest(input, imageResult(backup, false)).status).toBe("error");
    expect(imageRequest(input, imageResult(backup, true)).status).toBe("loaded");
  });
  test("failure without a different backup is terminal", () => {
    for (const input of [{ src: "cover.png" }, { src: "cover.png", fallbackSrc: "cover.png" }]) {
      expect(imageRequest(input, imageResult(imageRequest(input), false)).status).toBe("error");
    }
  });
  test("changing src, responsive candidates, sizes or backup restarts the primary", () => {
    const input = {
      src: "cover.png",
      srcSet: "cover@2x.png 2x",
      sizes: "50vw",
      fallbackSrc: "backup.png",
    };
    const failed = imageResult(imageRequest(input), false);
    for (const changed of [
      { ...input, src: "next.png" },
      { ...input, srcSet: "next@2x.png 2x" },
      { ...input, sizes: "100vw" },
      { ...input, fallbackSrc: "next-backup.png" },
    ]) {
      expect(imageRequest(changed, failed)).toMatchObject({
        usingFallback: false,
        status: "loading",
      });
    }
  });
  test("missing primary uses an explicit backup; no source gives an error", () => {
    expect(imageRequest({}).status).toBe("error");
    expect(imageRequest({ fallbackSrc: "backup.png" })).toMatchObject({
      displayedSrc: "backup.png",
      usingFallback: true,
      status: "loading",
    });
  });
  test("cached success and cached failure settle through the same result path", () => {
    const input = { src: "cover.png" };
    const request = imageRequest(input);
    expect(imageRequest(input, imageResult(request, true)).status).toBe("loaded");
    expect(imageRequest(input, imageResult(request, false)).status).toBe("error");
  });
  test("a loaded image is not reused as loaded while switching to a broken source and back", () => {
    const good = { src: "cover.png" };
    const broken = { src: "broken.png" };
    const loaded = imageResult(imageRequest(good), true);
    const switching = imageRequest(broken, loaded);
    expect(switching.status).toBe("loading");
    const error = imageResult(switching, false);
    expect(imageRequest(broken, error).status).toBe("error");
    const recovering = imageRequest(good, error);
    expect(recovering.status).toBe("loading");
    expect(imageRequest(good, imageResult(recovering, true)).status).toBe("loaded");
  });
});
