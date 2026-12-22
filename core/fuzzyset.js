function FuzzySet()
{
    this.controlPoints = [];
}

FuzzySet.prototype = {

    fuzzyfy: function(x)
    {
    },

    not: function(x)
    {
        return 1.0 - x;
    }

}

module.exports = FuzzySet;