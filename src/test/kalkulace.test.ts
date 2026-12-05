import { describe, expect, it } from "vitest";
import { spocitej } from "../lib/kalkulace";

describe("orientační kalkulace", () => {
  it("násobí cenu za m² plochou a standardem", () => {
    expect(spocitej("malovani", 100, "zakladni")).toEqual({ od: 14000, do: 17000 });
  });
  it("nadstandard je dražší než základ", () => {
    expect(spocitej("obklady", 10, "nadstandard").od).toBeGreaterThan(spocitej("obklady", 10, "zakladni").od);
  });
  it("záporná plocha dává nulu", () => {
    expect(spocitej("elektro", -5, "stredni")).toEqual({ od: 0, do: 0 });
  });
});
