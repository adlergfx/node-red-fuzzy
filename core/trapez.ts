import FuzzySet = require("./fuzzyset");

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

}

export = Trapez;
