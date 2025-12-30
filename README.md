## Calculator (expression parser)

Small expression parser/evaluator written in modern JavaScript (ES modules). It builds an expression tree from infix math strings and evaluates them, supporting literals, unary plus/minus, addition, subtraction, multiplication, and division.

### Features
- Infix expression parsing with precedence and associativity.
- Expression tree nodes with `evaluate()` and readable `toString()`.
- Extensible operation registration via `ExpressionParserBuilder`.
- JSDoc documentation and Jest test suite.

### Prerequisites
- Node.js 18+ (ESM, optional `--experimental-vm-modules` for Jest per script).
- npm.

### Setup
```bash
npm install
```

### Usage (CLI)
Evaluate an expression by passing it as the first argument:
```bash
node ./index.js "1 + 2 * 3"   # prints 7
node ./index.js "(10 - 4) / 3"
```

### Tests
```bash
npm run test
```

### Lint
```bash
npm run lint
```

### Docs
Generate HTML docs from JSDoc comments into the `out/` directory:
```bash
npm run docs
```

### Project structure
- `Expression.js`: base class for all expression nodes.
- `LiteralExpression.js`: numeric literal node.
- `AddExpression.js`, `SubExpression.js`, `MulExpression.js`, `DivExpression.js`: arithmetic nodes.
- `ExpressionParserBuilder.js` / `ExpressionParser.js`: tokenizer/parser builder and parser.
- `index.js`: CLI entrypoint wiring the preset parser.
- `operations.test.js`, `exceptions.test.js`: Jest suites.

### Extending operations
Use `ExpressionParserBuilder.preset().with_operation(symbol, config)` to add custom operations by providing a handler, extractor, precedence, and associativity. New operations should return instances derived from `Expression`.

### License
MIT

