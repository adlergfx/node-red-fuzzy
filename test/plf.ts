import {describe, it} from "node:test";
import * as assert from "node:assert";
import {PLF} from "../core/plf";
import {Triangle, EaseOut} from "../core/fuzzy";
import Vec from "../core/vec";

describe("PLF", () => {

    it("Cut", async () => {

const tri = new Triangle(1,2,3);
        const plf = new PLF().add(...tri.polygon(0,4));
        const cplf = plf.cut(0.8);

        const exp = [
            new Vec(0,0),
            new Vec(1,0),
            new Vec(1.8,0.8),
            new Vec(2.2,0.8),
            new Vec(3,0),
            new Vec(4,0),
        ];

        assert.equal(cplf.pnts.length, exp.length);
        cplf.pnts.forEach((p,i) => assert.ok(p.equals(exp[i])));

    });

    it("Union", async () => {
        const easeout = new EaseOut(1,2);
        const tri = new Triangle(1.5,2,2.5);

        const plf1 = new PLF().add(...easeout.polygon());
        const plf2 = new PLF().add(...tri.polygon());

        const united = plf1.union(plf2);

        const exp = [
            new Vec(1,1),
            new Vec(5.0/3.0,1.0/3.0),
            new Vec(2,1),
            new Vec(2.5,0),
        ];

        assert.equal(united.length, exp.length);
        united.pnts.forEach((v,i)=>assert.ok(v.equals(exp[i])));

    });

});
