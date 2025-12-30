import ExpressionParser from "./ExpressionParser.js";

/**
 * @module ExpressionParserBuilder
 */

/**
 * Builder class for constructing ExpressionParser instances with custom operations.
 * Provides a fluent interface for configuring parser operations.
 *
 * @class
 */
export default class ExpressionParserBuilder {
    /**
     * Creates a new ExpressionParserBuilder instance.
     */
    constructor() {
        /** @type {Object<string, Object>} */
        this.operations = {};
    }

    /**
     * Creates a new builder instance with preset parentheses operations.
     *
     * @static
     * @returns {ExpressionParserBuilder} A new builder instance with parentheses configured.
     */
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

    /**
     * Adds or updates an operation configuration for the parser.
     *
     * @param {string} token - The token that represents this operation (e.g., "+", "-", "u+").
     * @param {Object} config - Operation configuration object.
     * @param {Function} config.handler - Function that creates an expression from operands.
     * @param {Function} config.extractor - Function that extracts operands from the expression stack.
     * @param {number} config.precedence - Operator precedence (higher number = higher precedence).
     * @param {string} config.associativity - Operator associativity ("left" or "right").
     * @returns {ExpressionParserBuilder} Returns this builder for method chaining.
     */
    with_operation(token, { handler, extractor, precedence, associativity }) {
        this.operations[token] = {
            handler,
            extractor,
            precedence,
            associativity,
        };

        return this;
    }

    /**
     * Builds and returns a configured ExpressionParser instance.
     *
     * @returns {ExpressionParser} A new ExpressionParser instance with the configured operations.
     */
    build() {
        return new ExpressionParser(this.operations);
    }
}

