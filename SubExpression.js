import Expression from "./Expression.js";

export default class SubExpression extends Expression {
    constructor(lhs, rhs) {
        super();

        this.lhs = lhs;
        this.rhs = rhs;
    }

    toString() {
        return `(${this.lhs.evaluate()} - ${this.rhs.evaluate()})`;
    }

    evaluate() {
        return this.lhs.evaluate() - this.rhs.evaluate();
    }
}

