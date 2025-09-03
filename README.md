# String Calculator

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/yourusername/string-calculator)
[![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen.svg)](https://github.com/yourusername/string-calculator)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A simple calculator built with Test-Driven Development, supporting variable arguments and order of operations.

## Features

- Basic arithmetic operations (+, -, *, /)
- Variable number of arguments
- Order of operations
- Numbers > 1000 are treated as 0
- 100% test coverage

## Installation

```bash
git clone https://github.com/yourusername/string-calculator.git
cd string-calculator
npm install
```

## Usage

```javascript
const calc = require('./calculator');

calc(2, '+', 3);                    // 5
calc(2, '+', 3, '*', 4);            // 14 (order of operations)
calc(1, '+', 2, '*', 3, '+', 4);    // 11 (multiple operations)
calc(2, '+', 1001);                 // 2 (large numbers ignored)
```

## API

### `calc(...args)`

**Parameters:** Alternating numbers and operators (`+`, `-`, `*`, `/`)

**Returns:** `number` - calculated result

**Throws:** 
- `Division by zero`
- `Invalid operator` 
- `Invalid input type`

## Testing

```bash
npm test                # Run tests
npm run test:coverage   # Run with coverage
```

