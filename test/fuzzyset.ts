import {describe, it} from "node:test";
import {EaseIn, EaseOut, Triangle, Trapez} from "../core/fuzzy";
import * as assert from "node:assert";
import Vec from "../core/vec";

describe("fuzzysets", () => {

    it("EaseIn", async () => {
        const fs = new EaseIn(1,2);
        assert.equal( fs.fuzzyfy(0.5), 0 );
        assert.equal( fs.fuzzyfy(1.5), 0.5);
        assert.equal( fs.fuzzyfy(2.0), 1.0);
        assert.equal( fs.fuzzyfy(2.5), 1.0);

        const poly = [
            new Vec(0,0),
            new Vec(1,0),
            new Vec(2,1),
            new Vec(3,1)
        ];

        const p = fs.polygon(0,3);

        assert.equal( p.length, poly.length );

        p.forEach((v, i) => assert.ok(v.equals(poly[i])));


    })

    it("EaseOut", async () => {
        const fs = new EaseOut(1,2);
        assert.equal( fs.fuzzyfy(0.5), 1 );
        assert.equal( fs.fuzzyfy(1.5), 0.5);
        assert.equal( fs.fuzzyfy(2.0), 0.0);
        assert.equal( fs.fuzzyfy(2.5), 0.0);

        const poly = [
            new Vec(0,1),
            new Vec(1,1),
            new Vec(2,0),
            new Vec(3,0)
        ];

        const p = fs.polygon(0,3);

        assert.equal( p.length, poly.length );

        p.forEach((v, i) => assert.ok(v.equals(poly[i])));
    })

    it("Triangle", async () => {
        const fs = new Triangle(1,2, 3);
        assert.equal( fs.fuzzyfy(0.5), 0 );
        assert.equal( fs.fuzzyfy(1.5), 0.5);
        assert.equal( fs.fuzzyfy(2.0), 1.0);
        assert.equal( fs.fuzzyfy(2.5), 0.5);
        assert.equal( fs.fuzzyfy(3.0), 0.0);
        assert.equal( fs.fuzzyfy(4.0), 0.0);

        const poly = [
            new Vec(0,0),
            new Vec(1,0),
            new Vec(2,1),
            new Vec(3,0)
        ];

        const p = fs.polygon(0,3);

        assert.equal( p.length, poly.length );

        p.forEach((v, i) => assert.ok(v.equals(poly[i])));
    })

    it("Trapez", async () => {
        const fs = new Trapez(1,2, 3,4);
        assert.equal( fs.fuzzyfy(0.5), 0 );
        assert.equal( fs.fuzzyfy(1.5), 0.5);
        assert.equal( fs.fuzzyfy(2.0), 1.0);
        assert.equal( fs.fuzzyfy(2.5), 1.0);
        assert.equal( fs.fuzzyfy(3.0), 1.0);
        assert.equal( fs.fuzzyfy(3.5), 0.5);
        assert.equal( fs.fuzzyfy(4.0), 0.0);

        const poly = [
            new Vec(0,0),
            new Vec(1,0),
            new Vec(2,1),
            new Vec(3,1),
            new Vec(4,0)
        ];

        // request to short range here! to assert, that cp dominate
        const p = fs.polygon(0,3);

        assert.equal( p.length, poly.length );

        p.forEach((v, i) => assert.ok(v.equals(poly[i])));
    })


})
