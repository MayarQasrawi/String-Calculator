function calc(...args) {
  if (args.length === 0) throw new Error("No arguments provided");

  if (args.length === 1) {
    if (typeof args[0] !== "number") throw new Error("Invalid argument type");
    return args[0] > 1000 ? 0 : args[0];
  }

  // Validate alternating pattern of numbers and operators
  for (let i = 0; i < args.length; i++) {
    const expectedType = i % 2 === 0 ? "number" : "string";
    if (typeof args[i] !== expectedType) {
      throw new Error(i % 2 === 0 ? "Invalid input type" : "Invalid operator");
    }
    
    // Validate operator values
    if (expectedType === "string" && !["+", "-", "*", "/"].includes(args[i])) {
      throw new Error("Invalid operator");
    }
  }

  // Filter numbers > 1000
  const processedArgs = args.map((arg, index) => {
    return index % 2 === 0 && arg > 1000 ? 0 : arg;
  });

  let numbers = [];
  let operators = [];

  for (let i = 0; i < processedArgs.length; i++) {
    if (i % 2 === 0) numbers.push(processedArgs[i]);
    else operators.push(processedArgs[i]);
  }

  // First pass: handle multiplication and division
  for (let i = 0; i < operators.length; i++) {
    if (operators[i] === "*" || operators[i] === "/") {
      const left = numbers[i];
      const right = numbers[i + 1];

      if (operators[i] === "/" && right === 0) {
        throw new Error("Division by zero");
      }

      const result = operators[i] === "*" ? left * right : left / right;

      numbers.splice(i, 2, result);
      operators.splice(i, 1);
      i--;
    }
  }

  // Second pass: handle addition and subtraction
  let result = numbers[0];
  for (let i = 0; i < operators.length; i++) {
    if (operators[i] === "+") {
      result += numbers[i + 1];
    } else {
      result -= numbers[i + 1];
    }
  }
  
  return result;
}

module.exports = calc;