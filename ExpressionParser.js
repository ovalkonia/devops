import LiteralExpression from "./LiteralExpression.js";

/**
 * @module ExpressionParser
 */

/**
 * Parser for mathematical expressions using the shunting yard algorithm.
 * Handles tokenization and parsing of expressions with operator precedence and associativity.
 *
 * @class
 */
export default class ExpressionParser {
    /**
     * Creates a new ExpressionParser instance.
     *
     * @param {Object<string, Object>} operations - Object mapping operation tokens to their configuration.
     * @param {Function} operations[].handler - Function to create an expression from operands.
     * @param {Function} operations[].extractor - Function to extract operands from the expression stack.
     * @param {number} operations[].precedence - Operator precedence (higher number = higher precedence).
     * @param {string} operations[].associativity - Operator associativity ("left" or "right").
     */
    constructor(operations) {
        /** @type {Object<string, Object>} */
        this.operations = operations;
    }

    /**
     * Gets the handler function for a given operation token.
     *
     * @param {string} token - The operation token.
     * @returns {Function} The handler function for the operation.
     */
    get_handler(token) { return this.operations[token].handler; }

    /**
     * Gets the extractor function for a given operation token.
     *
     * @param {string} token - The operation token.
     * @returns {Function} The extractor function for the operation.
     */
    get_extractor(token) { return this.operations[token].extractor; }

    /**
     * Gets the precedence value for a given operation token.
     *
     * @param {string} token - The operation token.
     * @returns {number} The precedence value.
     */
    get_precedence(token) { return this.operations[token].precedence; }

    /**
     * Gets the associativity for a given operation token.
     *
     * @param {string} token - The operation token.
     * @returns {string} The associativity ("left" or "right").
     */
    get_associativity(token) { return this.operations[token].associativity; }

    /**
     * Tokenizes a mathematical expression string into an array of tokens.
     * Handles unary operators by converting leading + and - to "u+" and "u-" respectively.
     *
     * @param {string} input - The mathematical expression string to tokenize.
     * @returns {string[]} Array of tokens (numbers and operators).
     */
    tokenize(input) {
        const unary = input
            .replace(/\s+/g, "")
            .replace(/(?<![\d)!])\+/g, "u+")
            .replace(/(?<![\d)!])-/g, "u-");
        const operations = Object.keys(this.operations)
            .map(op => op.replace(/[-[\]/{}()*+?.\\^$|]/g, '\\$&'))
            .join('|');
        const regexp = new RegExp(`(\\d+(?:\\.\\d+)?|${operations})`, 'g');

        return unary.match(regexp) || [];
    }

    /**
     * Processes an operation by extracting operands and creating a new expression.
     *
     * @param {Expression[]} expressions - Stack of expressions to extract operands from.
     * @param {string} token - The operation token to process.
     */
    process_operation(expressions, token) {
        const handler = this.get_handler(token);
        const extractor = this.get_extractor(token);
        expressions.push(handler(...extractor(expressions)));
    }

    /**
     * Parses an array of tokens into an expression tree using the shunting yard algorithm.
     * Handles operator precedence, associativity, and parentheses.
     *
     * @param {string[]} tokens - Array of tokens to parse.
     * @returns {Expression} The root expression of the parsed expression tree.
     */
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

