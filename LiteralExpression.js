import Expression from "./Expression.js";

/**
 * @module LiteralExpression
 */

/**
 * Represents a literal numeric value in an expression.
 *
 * @class
 * @extends Expression
 */
export default class LiteralExpression extends Expression {
    /**
     * Creates a new LiteralExpression instance.
     *
     * @param {string|number} value - The numeric value to represent.
     */
    constructor(value) {
        super();

        /** @type {number} */
        this.value = Number(value);
    }

    /**
     * Returns a string representation of the literal value.
     *
     * @returns {string} String representation of the numeric value.
     */
    toString() {
        return `${this.evaluate()}`;
    }

    /**
     * Evaluates the literal expression, returning its numeric value.
     *
     * @returns {number} The numeric value of this literal expression.
     */
    evaluate() {
        return this.value;
    }
}

