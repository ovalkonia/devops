import LiteralExpression from "./LiteralExpression.js";

export default class ExpressionParser {
    constructor(operations) {
        this.operations = operations;
    }

    get_handler(token) { return this.operations[token].handler; }
    get_extractor(token) { return this.operations[token].extractor; }
    get_precedence(token) { return this.operations[token].precedence; }
    get_associativity(token) { return this.operations[token].associativity; }

    tokenize(input) {
        const unary = input
            .replace(/\s+/g, "")
            .replace(/(?<![\d)!])\+/g, "u+")
            .replace(/(?<![\d)!])\-/g, "u-");
        const operations = Object.keys(this.operations)
            .map(op => op.replace(/[-[\]/{}()*+?.\\^$|]/g, '\\$&'))
            .join('|');
        const regexp = new RegExp(`(\\d+(?:\\.\\d+)?|${operations})`, 'g');

        return unary.match(regexp) || [];
    }

    process_operation(expressions, token) {
        const handler = this.get_handler(token);
        const extractor = this.get_extractor(token);
        expressions.push(handler(...extractor(expressions)));
    }

    parse(tokens) {
        const expressions = [];
        const operations = [];

        for (const token of tokens) {
            if (!isNaN(token)) {
                expressions.push(new LiteralExpression(token));
                continue;
            }

            if (token === "(") {
                operations.push(token);
                continue;
            }

            if (token === ")") {
                while (operations.length && operations.at(-1) !== "(") {
                    this.process_operation(expressions, operations.pop());
                }
                operations.pop();
                continue;
            }

            while (operations.length && (
                this.get_precedence(operations.at(-1)) < this.get_precedence(token) ||
                this.get_precedence(operations.at(-1)) === this.get_precedence(token) &&
                this.get_associativity(operations.at(-1)) === "left")) {
                this.process_operation(expressions, operations.pop());
            }

            operations.push(token);
        }

        while (operations.length) {
            this.process_operation(expressions, operations.pop());
        }

        return expressions.at(0);
    }
}

