import EaseIn = require("./easein");
import Vec from "./vec";

class EaseOut extends EaseIn {

    public fuzzyfy(x: number): number
    {
        return this.not(super.fuzzyfy(x));
    }

    public polygon(min: number = Number.MAX_VALUE , max: number = -Number.MAX_VALUE): Vec[]
    {
        const cp = this.controlPoints;
        const res = [
            new Vec(cp[0], 1),
            new Vec(cp[1], 0)
        ];

        if (min < cp[0]) res.unshift( new Vec(min, 1) );
        if (max > cp[1]) res.push(new Vec(max, 0));

        return res;
    }
}

export = EaseOut;
