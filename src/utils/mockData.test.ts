import { expect, describe, it } from "bun:test";
import {
  getRandomSkills,
  getRandomInt,
  getRandomDecimal,
  getRandomName,
  getRandomEmail,
  skillsPool
} from "./mockData";

describe("mockData utils", () => {
  describe("getRandomSkills", () => {
    it("returns the requested number of skills", () => {
      const count = 5;
      const result = getRandomSkills(count);
      expect(result).toHaveLength(count);
    });

    it("returns an empty array when count is 0", () => {
      const result = getRandomSkills(0);
      expect(result).toHaveLength(0);
    });

    it("returns an empty array when count is negative", () => {
      const result = getRandomSkills(-5);
      expect(result).toHaveLength(0);
    });

    it("returns all skills if count exceeds pool size", () => {
      const result = getRandomSkills(skillsPool.length + 10);
      expect(result.length).toBeLessThanOrEqual(skillsPool.length);
      expect(result.length).toBe(skillsPool.length);
    });

    it("returns unique skills", () => {
      const count = 10;
      const result = getRandomSkills(count);
      const uniqueSkills = new Set(result);
      expect(uniqueSkills.size).toBe(result.length);
    });

    it("returns skills only from the skillsPool", () => {
      const count = 5;
      const result = getRandomSkills(count);
      result.forEach(skill => {
        expect(skillsPool).toContain(skill);
      });
    });
  });

  describe("getRandomInt", () => {
    it("returns an integer within the specified range", () => {
      const min = 10;
      const max = 20;
      for (let i = 0; i < 100; i++) {
        const result = getRandomInt(min, max);
        expect(result).toBeGreaterThanOrEqual(min);
        expect(result).toBeLessThanOrEqual(max);
        expect(Number.isInteger(result)).toBe(true);
      }
    });
  });

  describe("getRandomDecimal", () => {
    it("returns a decimal within the specified range", () => {
      const min = 1.5;
      const max = 5.5;
      for (let i = 0; i < 100; i++) {
        const result = getRandomDecimal(min, max);
        expect(result).toBeGreaterThanOrEqual(min);
        expect(result).toBeLessThanOrEqual(max);
      }
    });

    it("returns a decimal with the specified precision", () => {
      const min = 1;
      const max = 2;
      const precision = 3;
      const result = getRandomDecimal(min, max, precision);

      const multiplier = Math.pow(10, precision);
      // Use a small epsilon for floating point comparison if needed,
      // but getRandomDecimal uses Math.floor(value * multiplier) / multiplier
      // so result * multiplier should be an integer
      expect(Math.round(result * multiplier)).toBe(Math.floor(result * multiplier));
    });
  });

  describe("getRandomName", () => {
    it("returns a name with two parts", () => {
      const name = getRandomName();
      expect(typeof name).toBe("string");
      expect(name.split(" ")).toHaveLength(2);
    });
  });

  describe("getRandomEmail", () => {
    it("returns an email containing parts of the name", () => {
      const name = "John Doe";
      const email = getRandomEmail(name);
      expect(email).toContain("john");
      expect(email).toContain("doe");
      expect(email).toContain("@");
    });
  });
});
