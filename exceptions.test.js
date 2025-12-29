import LiteralExpression from "./LiteralExpression.js";
import AddExpression from "./AddExpression.js";

describe("Exceptions Suite", () => {
    test("FloatingPointPrecision", () => {
        const lhs = 0.1;
        const rhs = 0.2;
        const result = 0.3;

        const add_expression = new AddExpression(new LiteralExpression(lhs), new LiteralExpression(rhs));

        expect(add_expression.evaluate()).toBeCloseTo(result, 15);
    });
});

