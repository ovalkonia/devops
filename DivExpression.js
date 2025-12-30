import Expression from "./Expression.js";

/**
 * Division expression.
 *
 * Represents a binary division operation between two `Expression` instances.
 * The value is computed as `lhs / rhs` using the `evaluate()` results
 * of the left-hand side and right-hand side expressions.
 */
export default class DivExpression extends Expression {
    /**
     * Create a new division expression.
     *
     * @param {Expression} lhs - Left-hand side expression (numerator).
     * @param {Expression} rhs - Right-hand side expression (denominator).
     */
    constructor(lhs, rhs) {
        super();

        /**
         * Left-hand side expression.
         * @type {Expression}
         */
        this.lhs = lhs;

        /**
         * Right-hand side expression.
         * @type {Expression}
         */
        this.rhs = rhs;
    }

    /**
     * Return a string representation of the division expression.
     *
     * The string is based on the evaluated numeric values of the
     * left-hand and right-hand expressions, e.g. `"(6 / 3)"`.
     *
     * @returns {string} A human-readable representation of the division.
     */
    toString() {
        return `(${this.lhs.evaluate()} / ${this.rhs.evaluate()})`;
    }

    /**
     * Evaluate the division expression.
     *
     * This method evaluates `lhs` and `rhs` and returns the result
     * of dividing the left-hand side by the right-hand side.
     *
     * @returns {number} The numeric result of the division.
     */
    evaluate() {
        return this.lhs.evaluate() / this.rhs.evaluate();
    }
}

