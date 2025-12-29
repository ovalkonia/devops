import LiteralExpression from "./LiteralExpression.js";
import AddExpression from "./AddExpression.js";
import SubExpression from "./SubExpression.js";

describe("Operations Suite", () => {
    test("Addition", () => {
        const lhs = 15;
        const rhs = 25;
        const result = 40;

        const add_expression = new AddExpression(new LiteralExpression(lhs), new LiteralExpression(rhs));

        expect(add_expression.evaluate()).toBe(result);
    });
    test("Subtraction", () => {
        const lhs = 50;
        const rhs = 25;
        const result = 25;

        const sub_expression = new SubExpression(new LiteralExpression(lhs), new LiteralExpression(rhs));

        expect(sub_expression.evaluate()).toBe(result);
    });
});

