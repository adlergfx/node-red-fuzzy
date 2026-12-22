const FuzzySet = require('./fuzzyset');

function Triangle(x, y, z) {
    FuzzySet.call(this);
    this.controlPoints.push(x,y,z);
}

Triangle.prototype = Object.assign(Object.create(FuzzySet.prototype), {

    fuzzyfy: function(x){
        const cp = this.controlPoints;

        if (x > cp[0] && x <= cp[1])
            return (x - cp[0]) / (cp[1] - cp[0]);

        if (x > cp[1] && x < cp[2])
            return 1.0 - (x - cp[1]) / (cp[2] - cp[1]);

        return 0.0;
    }

});

module.exports = Triangle;