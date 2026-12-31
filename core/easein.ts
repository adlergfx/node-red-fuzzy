import FuzzySet = require("./fuzzyset");
import Vec from "./vec";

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

    public polygon(min: number = Number.MAX_VALUE , max: number = -Number.MAX_VALUE): Vec[]
    {
        const cp = this.controlPoints;
        const res = [
            new Vec(cp[0], 0),
            new Vec(cp[1], 1)
        ];

        if (min < cp[0]) res.unshift( new Vec(min, 0) );
        if (max > cp[1]) res.push(new Vec(max, 1));

        return res;
    }

}

export = EaseIn;
