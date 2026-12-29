const {describe, it, before} = require("node:test");
const assert = require("node:assert");
const {PLF} = require("../dist/core/plf");

let fa;
let fb;

function createData()
{
    fa = new PLF().add({x: 25, y: 1}, {x: 50, y: 0} );
    fb = new PLF().add({x: 25, y: 0}, {x: 50, y: 1}, {x: 75, y: 0} );
}


describe("test eval", ()=>{

    const eps = 0.0001;
    before(createData);

    it("in range", ()=>{
        assert.ok( Math.abs(fa.eval(37.5) - 0.5) < eps  )
    });

    it("before range", ()=>{
        assert.ok( Math.abs(fa.eval(-1) - 1.0) < eps  )
    });

    it("after range", ()=>{
        assert.ok( Math.abs(fa.eval(100)) < eps  )
        assert.ok( Math.abs(fb.eval(100)) < eps  )
    });

});

describe("test iterator", ()=>{
    before(createData);

    it("yields all edges", ()=>{
        const edges = [...fb.getEdges()];
        assert.strictEqual(edges.length, 2);
        assert.strictEqual(edges[0].p0.x, 25);
        assert.strictEqual(edges[1].p1.x, 75);
    });

});

describe("test union", async ()=>{
    before(createData);

    it("union", ()=>{
       let ca = fa.cut(0.8);
       let cb = fb.cut(0.2);
       let p = ca.union(cb);
    });

    it("reduce", ()=>{
       p = [fa, fb].reduce((a, b) => a.union(b), new PLF());
       assert.strictEqual(p.length, 4);
    });
});