import EaseIn = require("./easein");

class EaseOut extends EaseIn {

    public fuzzyfy(x: number): number
    {
        return this.not(super.fuzzyfy(x));
    }

}

export = EaseOut;
