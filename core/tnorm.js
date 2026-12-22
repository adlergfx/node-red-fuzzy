function TNorm()
{
    this.norm = Object.keys(TNorm.Norms)[0];    // fst norm preselected
}


TNorm.prototype = {

    setNorm: function (norm) {
        this.norm = norm;
    },

    apply: function(arr)
    {
        TNorm.Norms[this.norm](this, arr);
    }


}

module.exports = TNorm;