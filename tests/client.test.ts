import { describe, it, expect } from "vitest";
import { ApiMask } from "../src/index.js";

describe("ApiMask", () => {
  it("requires an api key", () => {
    // @ts-expect-error testing missing apiKey
    expect(() => new ApiMask({})).toThrow();
  });

  it("constructs with an api key", () => {
    const client = new ApiMask({ apiKey: "am_live_test" });
    expect(client.baseUrl).toBe("https://api.apimask.dev");
  });
});
