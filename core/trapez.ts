import FuzzySet = require("./fuzzyset");
import Vec from "./vec";

class Trapez extends FuzzySet {

    public constructor(x: number, y: number, z: number, w: number) {
        super();
        this.controlPoints.push(x, y, z, w);
    }

    /*
     *           1---------2
     *          /           \
     *         /             \
     * -------0               3----------
     */
    public fuzzyfy(x: number): number
    {
        const cp = this.controlPoints;

        if (x >= cp[1] && x <= cp[2]) return 1;

        if (x > cp[0] && x <= cp[1])
            return (x - cp[0]) / (cp[1] - cp[0]);

        if (x > cp[2] && x < cp[3])
            return 1.0 - (x - cp[2]) / (cp[3] - cp[2]);

        return 0.0;
    }

    public polygon(min: number = Number.MAX_VALUE , max: number = -Number.MAX_VALUE): Vec[] {
        const cp = this.controlPoints;
        const res = [
            new Vec(cp[0], 0),
            new Vec(cp[1], 1),
            new Vec(cp[2], 1),
            new Vec(cp[3], 0)
        ];

        if (min < cp[0]) res.unshift(new Vec(min, 0));
        if (max > cp[3]) res.push(new Vec(max, 0));

        return res;
    }
}

export = Trapez;
