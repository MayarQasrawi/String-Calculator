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



  describe("Invalid inputs", () => {

    it("should return an error for invalid operator", () => {
      expect(calc(2, "%", 3)).toBeInstanceOf(Error);
      expect(calc(2, "x", 3)).toBeInstanceOf(Error);
      expect(calc(2, "add", 3)).toBeInstanceOf(Error);
      expect(calc(2, "$", 3)).toBeInstanceOf(Error);
    });

    it("should return an error for non-numeric inputs", () => {
      expect(calc("a", "+", 2)).toBeInstanceOf(Error);
      expect(calc(2, "+", "b")).toBeInstanceOf(Error);
      expect(calc("m", "*", "y")).toBeInstanceOf(Error);
    });

    it("should return error for no arguments", ()=>{
      expect(calc()).toBeInstanceOf(Error);
    })

    it("should return error for single non-numeric argument", ()=>{
       expect(calc([])).toBeInstanceOf(Error);
      expect(calc(null)).toBeInstanceOf(Error);
      expect(calc(undefined)).toBeInstanceOf(Error);
      expect(calc("string")).toBeInstanceOf(Error);
    });

    it("should return filtered single argument", () => {
      expect(calc(1)).toBe(1);
      expect(calc(1500, "+", 0)).toBe(0);
      expect(calc(2000, "+", 2)).toBe(2);
      expect(calc(500, "+", 600)).toBe(1100);
    });


    // Test case: Division by zero
  it('should throw an error when dividing by zero', () => {
    expect(() => calc(6, '/', 0)).toThrow('Division by zero');
  });

  it("should return 0 for numbers greater than 1000", () => {
    expect(calc(1001)).toBe(0);
    expect(calc(1500, "+", 0)).toBe(0);
    expect(calc(2000, "+", 2)).toBe(2);
    expect(calc(500, "+", 600)).toBe(1100);
  });

    // Test case: Order of operations
  it('should follow the correct order of operations', () => {
    expect(calc(2, '+', 3, '*', 4)).toBe(14);
    expect(calc(2, '*', 3, '+', 4)).toBe(10);
  });

});

//Test case: handle an unknown amount of numbers
  it("should handle an unknown amount of numbers", () => {
    expect(calc(1, "+", 2, "+", 3,"-",9)).toBe(-3);
    expect(calc(10, "*", 2, "*", 3)).toBe(60);
  });

  // Test case: Order of operations
  it('should follow the correct order of operations', () => {
    expect(calc(2, '+', 3, '*', 4)).toBe(14);
    expect(calc(5, "+", 10, "*", 2)).toBe(25);

  });
});
