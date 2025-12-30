import Expression from "./Expression.js";

/**
 * @module AddExpression
 */

/**
 * Represents an addition operation between two expressions.
 *
 * @class
 * @extends Expression
 */
export default class AddExpression extends Expression {
    /**
     * Creates a new AddExpression instance.
     *
     * @param {Expression} lhs - The left-hand side expression.
     * @param {Expression} rhs - The right-hand side expression.
     */
    constructor(lhs, rhs) {
        super();

        /** @type {Expression} */
        this.lhs = lhs;
        /** @type {Expression} */
        this.rhs = rhs;
    }

    /**
     * Returns a string representation of the addition expression.
     *
     * @returns {string} String representation in the format "(lhs + rhs)".
     */
    toString() {
        return `(${this.lhs.evaluate()} + ${this.rhs.evaluate()})`;
    }

    /**
     * Evaluates the addition expression by summing the left and right operands.
     *
     * @returns {number} The sum of the left and right expressions.
     */
    evaluate() {
        return this.lhs.evaluate() + this.rhs.evaluate();
    }
}

