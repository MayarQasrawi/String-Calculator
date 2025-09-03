// calculator.test.js
const calc = require("./calculator");

describe("Calculator", () => {
  // Test case: Addition
  it("should return the correct sum of two numbers", () => {
    expect(calc(2, "+", 3)).toBe(5);
  });

  // Test case: Subtraction
  it("should return the correct difference of two numbers", () => {
    expect(calc(5, "-", 2)).toBe(3);
  });

  // Test case: Multiplication
  it("should return the correct product of two numbers", () => {
    expect(calc(4, "*", 6)).toBe(24);
  });

  // Test case: Division
  it("should return the correct quotient of two numbers", () => {
    expect(calc(10, "/", 2)).toBe(5);
  });

  // Test case: Negative numbers
  it("should handle negative numbers correctly", () => {
    expect(calc(-8, "+", 5)).toBe(-3);
  });

  // Test case: Decimal numbers
  it("should handle decimal numbers correctly", () => {
    expect(calc(3.5, "*", 2)).toBe(7);
  });

  // Test case: Single number
  it("should return filtered single argument", () => {
    expect(calc(1)).toBe(1);
    expect(calc(1001)).toBe(0);
  });

  // Test case: Numbers > 1000 filtering
  it("should return 0 for numbers greater than 1000", () => {
    expect(calc(1001)).toBe(0);
    expect(calc(1500, "+", 5)).toBe(5); // 0 + 5 = 5
    expect(calc(2000, "+", 2)).toBe(2); // 0 + 2 = 2
    expect(calc(500, "+", 600)).toBe(1100); // 500 + 600 = 1100
  });

  // Test case: Multiple operations
  it("should handle an unknown amount of numbers", () => {
    expect(calc(1, "+", 2, "+", 3, "-", 9)).toBe(-3);
    expect(calc(10, "*", 2, "*", 3)).toBe(60);
  });

  // Test case: Order of operations
  it("should follow the correct order of operations", () => {
    expect(calc(2, "+", 3, "*", 4)).toBe(14); // 2 + (3 * 4) = 14
    expect(calc(5, "+", 10, "*", 2)).toBe(25); // 5 + (10 * 2) = 25
    expect(calc(2, "*", 3, "+", 4)).toBe(10); // (2 * 3) + 4 = 10
  });

  describe("Error handling", () => {
    // Test case: Division by zero
    it("should throw an error when dividing by zero", () => {
      expect(() => calc(6, "/", 0)).toThrow("Division by zero");
      expect(() => calc(10, "/", 0)).toThrow("Division by zero");
    });

    it("should throw an error for invalid operator", () => {
      expect(() => calc(2, "%", 3)).toThrow("Invalid operator");
      expect(() => calc(2, "x", 3)).toThrow("Invalid operator");
      expect(() => calc(2, "add", 3)).toThrow("Invalid operator");
      expect(() => calc(2, "$", 3)).toThrow("Invalid operator");
    });

    it("should throw an error for non-numeric inputs", () => {
      expect(() => calc("a", "+", 2)).toThrow("Invalid input type");
      expect(() => calc(2, "+", "b")).toThrow("Invalid input type");
      expect(() => calc("m", "*", "y")).toThrow("Invalid input type");
    });

    it("should throw error for no arguments", () => {
      expect(() => calc()).toThrow("No arguments provided");
    });

    it("should throw error for single non-numeric argument", () => {
      expect(() => calc([])).toThrow("Invalid argument type");
      expect(() => calc(null)).toThrow("Invalid argument type");
      expect(() => calc(undefined)).toThrow("Invalid argument type");
      expect(() => calc("string")).toThrow("Invalid argument type");
    });

    it("should throw error for invalid argument pattern", () => {
      expect(() => calc(2, 3)).toThrow("Invalid operator");
      expect(() => calc(2, 3, 4)).toThrow("Invalid operator");
      expect(() => calc("+", "-")).toThrow("Invalid input type");
    });

    it("should throw error for division by filtered zero", () => {
      expect(() => calc(10, "/", 1001)).toThrow("Division by zero");
    });
  });
});