import { describe, expect, it } from "vitest";
import { apiUrl } from "../utils/apiUrl";

describe("apiUrl", () => {
  it("prefixes API paths with the configured Next.js basePath", () => {
    expect(apiUrl("/api/admin-auth")).toBe("/gallery/api/admin-auth");
    expect(apiUrl("/api/delete?public_id=a%2Fb")).toBe(
      "/gallery/api/delete?public_id=a%2Fb",
    );
  });

  it("normalizes missing leading slashes and trailing basePath slashes", () => {
    expect(apiUrl("api/upload", "/gallery/")).toBe("/gallery/api/upload");
  });

  it("returns the normalized path when basePath is empty", () => {
    expect(apiUrl("/api/upload", "")).toBe("/api/upload");
  });

  it("does not double-prefix a path that already includes the basePath", () => {
    expect(apiUrl("/gallery/api/upload", "/gallery")).toBe(
      "/gallery/api/upload",
    );
  });
});
