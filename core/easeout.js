const EaseIn = require("./easein");

function EaseOut(x0, x1)
{
    EaseIn.call(this, x0, x1);
}

EaseOut.prototype = Object.assign(Object.create(EaseIn.prototype), {

    fuzzyfy: function(x)
    {
       return this.not(EaseIn.prototype.fuzzyfy.call(this, x));
    }

});

module.exports = EaseOut;
