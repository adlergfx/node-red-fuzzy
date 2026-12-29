import FuzzySet = require("./fuzzyset");

class Triangle extends FuzzySet {

    public constructor(x: number, y: number, z: number) {
        super();
        this.controlPoints.push(x, y, z);
    }

    public fuzzyfy(x: number): number
    {
        const cp = this.controlPoints;

        if (x > cp[0] && x <= cp[1])
            return (x - cp[0]) / (cp[1] - cp[0]);

        if (x > cp[1] && x < cp[2])
            return 1.0 - (x - cp[1]) / (cp[2] - cp[1]);

        return 0.0;
    }

}

export = Triangle;
