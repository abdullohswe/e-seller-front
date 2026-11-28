import { describe, expect, it } from "vitest";
import { pickTexts } from "./index";

describe("pickTexts", () => {
  it("uses Russian for ru, Uzbek otherwise", () => {
    expect(pickTexts("ru").tabStock).toBe("Остатки");
    expect(pickTexts("ru-RU").tabStock).toBe("Остатки");
    expect(pickTexts("uz").tabStock).toBe("Qoldiq");
    expect(pickTexts(undefined).tabStock).toBe("Qoldiq");
  });
});
