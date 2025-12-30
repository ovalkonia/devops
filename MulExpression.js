import Expression from "./Expression.js";

/**
 * Multiplication expression.
 *
 * Represents a binary multiplication operation between two `Expression`
 * instances. The value is computed as `lhs * rhs` using the `evaluate()`
 * results of the left-hand side and right-hand side expressions.
 */
export default class MulExpression extends Expression {
    /**
     * Create a new multiplication expression.
     *
     * @param {Expression} lhs - Left-hand side expression (multiplicand).
     * @param {Expression} rhs - Right-hand side expression (multiplier).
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
     * Return a string representation of the multiplication expression.
     *
     * The string is based on the evaluated numeric values of the
     * left-hand and right-hand expressions, e.g. `"(6 * 3)"`.
     *
     * @returns {string} A human-readable representation of the multiplication.
     */
    toString() {
        return `(${this.lhs.evaluate()} * ${this.rhs.evaluate()})`;
    }

    /**
     * Evaluate the multiplication expression.
     *
     * This method evaluates `lhs` and `rhs` and returns the result
     * of multiplying the left-hand side by the right-hand side.
     *
     * @returns {number} The numeric result of the multiplication.
     */
    evaluate() {
        return this.lhs.evaluate() * this.rhs.evaluate();
    }
}

