import Expression from "./Expression.js";

export default class LiteralExpression extends Expression {
    constructor(value) {
        super();

        this.value = Number(value);
    }

    toString() {
        return `${this.evaluate()}`;
    }

    evaluate() {
        return this.value;
    }
}

