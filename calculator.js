function calc(...args) {

  if(args.length === 0 )
    return new Error("No arguments provided")
  
  if (args.length === 1){
    if(typeof args[0] !== "number")
      return new Error("Invalid argument type")
    return args[0]>1000? 0 : args[0];
  }

  if (args.length === 3){

       const [a, operator, b] = args;
       if(typeof a !=="number" || typeof b !=="number" || ! ["+", "-", "*", "/"].includes(operator))
         return new Error("Invalid argument type")


      const filteredA = a > 1000? 0: a;
      const filteredB = b > 1000 ? 0: b;
      
  
  switch (operator) {
    case "+":
      return filteredA + filteredB;
    case "-":
      return filteredA - filteredB;
    case "*":
      return filteredA * filteredB;
    case "/":
      if (filteredB === 0) throw new Error("Division by zero");
      return filteredA / filteredB;
  }
}
  return new Error("Invalid number of arguments")
}

module.exports = calc;
