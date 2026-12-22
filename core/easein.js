const FuzzySet = require("./fuzzyset");

function EaseIn(x0, x1)
{
    FuzzySet.call(this);
    this.controlPoints.push(x0, x1);
}

EaseIn.prototype = Object.assign(Object.create(FuzzySet.prototype), {

    fuzzyfy: function(x)
    {
        const cp = this.controlPoints;
        if (x <= cp[0]) return 0;
        if (x >= cp[1]) return 1;
        return (x - cp[0]) / (cp[1] - cp[0]);
    }

});

module.exports = EaseIn;

