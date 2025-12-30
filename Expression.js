/**
 * @module Expression
 */

/**
 * Abstract base class representing a mathematical expression.
 * All expression types must extend this class and implement the required methods.
 *
 * @class
 * @abstract
 */
export default class Expression {
    /**
     * Returns a string representation of the expression.
     *
     * @abstract
     * @returns {string} String representation of the expression.
     * @throws {Error} If the method is not implemented by a subclass.
     */
    toString() {
        throw new Error("The `toString` method is not implemented");
    }

    /**
     * Evaluates the expression and returns its numeric value.
     *
     * @abstract
     * @returns {number} The numeric result of evaluating the expression.
     * @throws {Error} If the method is not implemented by a subclass.
     */
    evaluate() {
        throw new Error("The `evaluate` method is not implemented");
    }
}

