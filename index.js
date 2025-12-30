/**
 * @module index
 */

import ExpressionParserBuilder from "./ExpressionParserBuilder.js";
import LiteralExpression from "./LiteralExpression.js";
import AddExpression from "./AddExpression.js";
import SubExpression from "./SubExpression.js";
import MulExpression from "./MulExpression.js";
import DivExpression from "./DivExpression.js";

/**
 * Main entry point for the calculator CLI application.
 * Parses command-line input, evaluates the mathematical expression, and prints the result.
 *
 * @function main
 * @memberof module:index
 * @throws {Error} If no input is provided via command-line arguments.
 */
function main() {
    const input = process.argv.at(2);
    if (!input) {
        throw new Error("Input not provided");
    }

    const parser = ExpressionParserBuilder.preset()
        .with_operation("u+", {
            handler: value => new AddExpression(new LiteralExpression(0), value),
            extractor: expressions => {
                const value = expressions.pop();

                return [value];
            },
            precedence: 3,
            associativity: "left",
        })
        .with_operation("u-", {
            handler: value => new SubExpression(new LiteralExpression(0), value),
            extractor: expressions => {
                const value = expressions.pop();

                return [value];
            },
            precedence: 3,
            associativity: "left",
        })
        .with_operation("*", {
            handler: (lhs, rhs) => new MulExpression(lhs, rhs),
            extractor: expressions => {
                const rhs = expressions.pop();
                const lhs = expressions.pop();

                return [lhs, rhs];
            },
            precedence: 5,
            associativity: "left",
        })
        .with_operation("/", {
            handler: (lhs, rhs) => new DivExpression(lhs, rhs),
            extractor: expressions => {
                const rhs = expressions.pop();
                const lhs = expressions.pop();

                return [lhs, rhs];
            },
            precedence: 5,
            associativity: "left",
        })
        .with_operation("+", {
            handler: (lhs, rhs) => new AddExpression(lhs, rhs),
            extractor: expressions => {
                const rhs = expressions.pop();
                const lhs = expressions.pop();

                return [lhs, rhs];
            },
            precedence: 6,
            associativity: "left",
        })
        .with_operation("-", {
            handler: (lhs, rhs) => new SubExpression(lhs, rhs),
            extractor: expressions => {
                const rhs = expressions.pop();
                const lhs = expressions.pop();

                return [lhs, rhs];
            },
            precedence: 6,
            associativity: "left",
        })
        .build();

    const tokens = parser.tokenize(input);
    const expression = parser.parse(tokens);
    const result = expression.evaluate();

    console.log(result);
}

try {
    main();
} catch (error) {
    console.log(error.message);
}

