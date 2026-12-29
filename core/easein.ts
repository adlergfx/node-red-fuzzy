import FuzzySet = require("./fuzzyset");

class EaseIn extends FuzzySet {

    public constructor(x0: number, x1: number) {
        super();
        this.controlPoints.push(x0, x1);
    }

    public fuzzyfy(x: number): number
    {
        const cp = this.controlPoints;
        if (x <= cp[0]) return 0;
        if (x >= cp[1]) return 1;
        return (x - cp[0]) / (cp[1] - cp[0]);
    }

}

export = EaseIn;
