import ExpressionParser from "./ExpressionParser.js";

export default class ExpressionParserBuilder {
    constructor() {
        this.operations = {};
    }

    static preset() {
        return new this()
            .with_operation("(", {
                handler: null,
                extractor: null,
                precedence: Infinity,
                associativity: null,
            })
            .with_operation(")", {
                handler: null,
                extractor: null,
                precedence: Infinity,
                associativity: null,
            });
    }

    with_operation(token, { handler, extractor, precedence, associativity }) {
        this.operations[token] = {
            handler,
            extractor,
            precedence,
            associativity,
        };

        return this;
    }

    build() {
        return new ExpressionParser(this.operations);
    }
}

