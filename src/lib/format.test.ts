import { describe, expect, it } from "vitest";

import { formatTimer, parseTimeInput } from "./format";

describe("parseTimeInput", () => {
  it("parses plain seconds", () => {
    expect(parseTimeInput("90")).toBe(90);
  });

  it("parses minutes:seconds", () => {
    expect(parseTimeInput("1:30")).toBe(90);
  });

  it("parses hours:minutes:seconds", () => {
    expect(parseTimeInput("1:02:03")).toBe(3723);
  });

  it("rejects empty and non-numeric input", () => {
    expect(parseTimeInput("")).toBeNull();
    expect(parseTimeInput("abc")).toBeNull();
  });

  it("rejects more than three segments", () => {
    expect(parseTimeInput("1:2:3:4")).toBeNull();
  });
});

describe("formatTimer", () => {
  it("formats m:ss under an hour", () => {
    expect(formatTimer(90)).toBe("1:30");
  });
});
