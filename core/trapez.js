const FuzzySet = require('./fuzzyset');

function Trapez(x, y, z, w) {
    FuzzySet.call(this);
    this.controlPoints.push(x,y,z,w);
}

Trapez.prototype = Object.assign(Object.create(FuzzySet.prototype), {


    /*
     *           1---------2
     *          /           \
     *         /             \
     * -------0               3----------
     */
    fuzzyfy: function(x){
        const cp = this.controlPoints;

        if (x >= cp[1] && x <= cp[2]) return 1;

        if (x > cp[0] && x <= cp[1])
            return (x - cp[0]) / (cp[1] - cp[0]);

        if (x > cp[2] && x < cp[3])
            return 1.0 - (x - cp[2]) / (cp[3] - cp[2]);

        return 0.0;
    }

});

module.exports = Trapez;
