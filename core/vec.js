function Vec(x = 0, y = 0)
{
    this.x = x;
    this.y = y;
}

Vec.Sub = function(a,b){
    return new Vec(a.x - b.x, a.y - b.y);
}

Vec.Dot = function(a,b) {
    return a.x * b.x + a.y * b.y;
}

Vec.Add = function(a,b) {
    return new Vec(a.x + b.x, a.y + b.y);
}

Vec.Mul = function(a,s) {
    return new Vec(a.x *s, a.y *s);
}


Vec.prototype = {
    length: function() {
        return Math.sqrt(Vec.Dot(this, this));
    },

    copy(){
        return new Vec(this.x, this.y);
    }
}


module.exports = Vec;