const {describe, it} = require("node:test");
const assert = require("node:assert");
const Edge = require("../dist/core/edge");
const Vec = require("../dist/core/vec");

describe("edge", function() {

    const eps = 0.0001;

    let a = new Edge( new Vec(25,1), new Vec(50, 0) );
    let b = new Edge( new Vec(25,0), new Vec(50, 1) );
    let c = new Edge( new Vec(0,0), new Vec(25, 1) );

    it("intersect", function() {
       const t = a.intersect(b);
       assert.ok(t !== null);
       const px = a.lerp(t);
       assert.ok(Vec.Sub(px, new Vec(37.5, 0.5)).length() < eps);
       const t2 = a.intersect(c);
       assert.ok( t2 <= 0 );
    });


});