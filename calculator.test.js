// calculator.test.js
const calc = require("./calculator");

describe("Calculator", () => {
  describe("Basic arithmetic operations", () => {
    it("should return the correct sum of two numbers", () => {
      // Arrange
      const a = 2;
      const operator = "+";
      const b = 3;
      const expected = 5;

      // Act
      const result = calc(a, operator, b);

      // Assert
      expect(result).toBe(expected);
    });

    it("should return the correct difference of two numbers", () => {
      // Arrange
      const a = 5;
      const operator = "-";
      const b = 2;
      const expected = 3;

      // Act
      const result = calc(a, operator, b);

      // Assert
      expect(result).toBe(expected);
    });

    it("should return the correct product of two numbers", () => {
      // Arrange
      const a = 4;
      const operator = "*";
      const b = 6;
      const expected = 24;

      // Act
      const result = calc(a, operator, b);

      // Assert
      expect(result).toBe(expected);
    });

    it("should return the correct quotient of two numbers", () => {
      // Arrange
      const a = 10;
      const operator = "/";
      const b = 2;
      const expected = 5;

      // Act
      const result = calc(a, operator, b);

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe("Special number handling", () => {
    it("should handle negative numbers correctly", () => {
      // Arrange
      const a = -8;
      const operator = "+";
      const b = 5;
      const expected = -3;

      // Act
      const result = calc(a, operator, b);

      // Assert
      expect(result).toBe(expected);
    });

    it("should handle decimal numbers correctly", () => {
      // Arrange
      const a = 3.5;
      const operator = "*";
      const b = 2;
      const expected = 7;

      // Act
      const result = calc(a, operator, b);

      // Assert
      expect(result).toBe(expected);
    });

    it("should return filtered single argument", () => {
      // Arrange & Act & Assert
      expect(calc(1)).toBe(1);
      expect(calc(1001)).toBe(0);
    });

    it("should return 0 for numbers greater than 1000", () => {
      // Arrange & Act & Assert
      expect(calc(1001)).toBe(0);
      expect(calc(1500, "+", 5)).toBe(5);
      expect(calc(2000, "+", 2)).toBe(2);
      expect(calc(500, "+", 600)).toBe(1100);
    });
  });

  describe("Multiple operations and order of operations", () => {
    it("should handle an unknown amount of numbers", () => {
      // Arrange
      const expression1 = [1, "+", 2, "+", 3, "-", 9];
      const expected1 = -3;
      
      const expression2 = [10, "*", 2, "*", 3];
      const expected2 = 60;

      // Act
      const result1 = calc(...expression1);
      const result2 = calc(...expression2);

      // Assert
      expect(result1).toBe(expected1);
      expect(result2).toBe(expected2);
    });

    it("should follow the correct order of operations", () => {
      // Arrange
      const expression1 = [2, "+", 3, "*", 4];
      const expected1 = 14;
      
      const expression2 = [5, "+", 10, "*", 2];
      const expected2 = 25;
      
      const expression3 = [2, "*", 3, "+", 4];
      const expected3 = 10;

      // Act
      const result1 = calc(...expression1);
      const result2 = calc(...expression2);
      const result3 = calc(...expression3);

      // Assert
      expect(result1).toBe(expected1);
      expect(result2).toBe(expected2);
      expect(result3).toBe(expected3);
    });
  });

  describe("Error handling", () => {
    it("should throw an error when dividing by zero", () => {
      // Arrange
      const expression1 = [6, "/", 0];
      const expression2 = [10, "/", 0];
      const errorMessage = "Division by zero";

      // Act & Assert
      expect(() => calc(...expression1)).toThrow(errorMessage);
      expect(() => calc(...expression2)).toThrow(errorMessage);
    });

    it("should throw an error for invalid operator", () => {
      // Arrange
      const expressions = [
        [2, "%", 3],
        [2, "x", 3],
        [2, "add", 3],
        [2, "$", 3]
      ];
      const errorMessage = "Invalid operator";

      // Act & Assert
      expressions.forEach(expression => {
        expect(() => calc(...expression)).toThrow(errorMessage);
      });
    });

    it("should throw an error for non-numeric inputs", () => {
      // Arrange
      const expressions = [
        ["a", "+", 2],
        [2, "+", "b"],
        ["m", "*", "y"]
      ];
      const errorMessage = "Invalid input type";

      // Act & Assert
      expressions.forEach(expression => {
        expect(() => calc(...expression)).toThrow(errorMessage);
      });
    });

    it("should throw error for no arguments", () => {
      // Arrange
      const errorMessage = "No arguments provided";

      // Act & Assert
      expect(() => calc()).toThrow(errorMessage);
    });

    it("should throw error for single non-numeric argument", () => {
      // Arrange
      const invalidInputs = [[], null, undefined, "string"];
      const errorMessage = "Invalid argument type";

      // Act & Assert
      invalidInputs.forEach(input => {
        expect(() => calc(input)).toThrow(errorMessage);
      });
    });

    it("should throw error for invalid argument pattern", () => {
      // Arrange
      const expressions = [
        [2, 3],
        [2, 3, 4],
        ["+", "-"]
      ];
      const errorMessages = ["Invalid operator", "Invalid operator", "Invalid input type"];

      // Act & Assert
      expressions.forEach((expression, index) => {
        expect(() => calc(...expression)).toThrow(errorMessages[index]);
      });
    });

    it("should throw error for division by filtered zero", () => {
      // Arrange
      const expression = [10, "/", 1001];
      const errorMessage = "Division by zero";

      // Act & Assert
      expect(() => calc(...expression)).toThrow(errorMessage);
    });
  });
});