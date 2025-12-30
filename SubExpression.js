import Expression from "./Expression.js";

/**
 * @module SubExpression
 */

/**
 * Represents a subtraction operation between two expressions.
 * 
 * @class
 * @extends Expression
 */
export default class SubExpression extends Expression {
    /**
     * Creates a new SubExpression instance.
     * 
     * @param {Expression} lhs - The left-hand side expression (minuend).
     * @param {Expression} rhs - The right-hand side expression (subtrahend).
     */
    constructor(lhs, rhs) {
        super();

        /** @type {Expression} */
        this.lhs = lhs;
        /** @type {Expression} */
        this.rhs = rhs;
    }

    /**
     * Returns a string representation of the subtraction expression.
     * 
     * @returns {string} String representation in the format "(lhs - rhs)".
     */
    toString() {
        return `(${this.lhs.evaluate()} - ${this.rhs.evaluate()})`;
    }

    /**
     * Evaluates the subtraction expression by subtracting the right operand from the left.
     * 
     * @returns {number} The difference of the left and right expressions.
     */
    evaluate() {
        return this.lhs.evaluate() - this.rhs.evaluate();
    }
}

